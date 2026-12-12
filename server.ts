import crypto from 'crypto';
import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(__dirname, 'data');
const MESSAGES_FILE = path.resolve(DATA_DIR, 'messages.json');
const ADMIN_FILE = path.resolve(DATA_DIR, 'admin.json');

const SESSION_SECRET =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16
    ? process.env.SESSION_SECRET
    : crypto.randomBytes(32).toString('hex');

const TOKEN_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours

interface StoredMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  receivedAt: string;
}

interface AdminCredential {
  salt: string;
  hash: string;
  claimedAt: string;
}

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, {recursive: true});
  }
}

function readMessages(): StoredMessage[] {
  ensureDataDir();
  if (!fs.existsSync(MESSAGES_FILE)) {
    return [];
  }
  try {
    const raw = fs.readFileSync(MESSAGES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeMessages(messages: StoredMessage[]): void {
  ensureDataDir();
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify(messages, null, 2), 'utf8');
}

function readAdminCredential(): AdminCredential | null {
  ensureDataDir();
  if (!fs.existsSync(ADMIN_FILE)) {
    return null;
  }
  try {
    const raw = fs.readFileSync(ADMIN_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<AdminCredential>;
    if (typeof parsed.salt === 'string' && typeof parsed.hash === 'string') {
      return {
        salt: parsed.salt,
        hash: parsed.hash,
        claimedAt: typeof parsed.claimedAt === 'string' ? parsed.claimedAt : '',
      };
    }
    return null;
  } catch {
    return null;
  }
}

function timingSafeStringMatch(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function verifyPassword(password: string): boolean {
  const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
  if (envPasscode.length > 0) {
    return timingSafeStringMatch(password, envPasscode);
  }
  const stored = readAdminCredential();
  if (!stored) {
    return false;
  }
  const derived = crypto.scryptSync(password, stored.salt, 64);
  const storedBuf = Buffer.from(stored.hash, 'hex');
  if (derived.length !== storedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(derived, storedBuf);
}

function signToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'admin',
      exp: Date.now() + TOKEN_TTL_MS,
      nonce: crypto.randomBytes(8).toString('hex'),
    }),
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) {
    return false;
  }
  const [payload, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return false;
  }
  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return decoded.role === 'admin' && typeof decoded.exp === 'number' && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

function requireAdmin(
  req: express.Request,
  res: express.Response,
  next: express.NextFunction,
): void {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    res.status(401).json({ok: false, error: 'Authentication required.'});
    return;
  }
  const token = authHeader.slice(7).trim();
  if (!verifyToken(token)) {
    res.status(401).json({ok: false, error: 'Invalid or expired session.'});
    return;
  }
  next();
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({limit: '32kb'}));

  app.get('/api/admin/status', (_req, res) => {
    const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
    if (envPasscode.length > 0) {
      res.json({ok: true, mode: 'env'});
      return;
    }
    const stored = readAdminCredential();
    res.json({ok: true, mode: stored ? 'claimed' : 'unclaimed'});
  });

  app.post('/api/admin/claim', (req, res) => {
    const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
    if (envPasscode.length > 0) {
      res.status(403).json({ok: false, error: 'Passcode is managed via server configuration.'});
      return;
    }

    const rawPassword = typeof req.body?.password === 'string' ? req.body.password.trim() : '';
    if (rawPassword.length < 6 || rawPassword.length > 128) {
      res
        .status(400)
        .json({ok: false, error: 'Password must be between 6 and 128 characters.'});
      return;
    }

    ensureDataDir();
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.scryptSync(rawPassword, salt, 64).toString('hex');
    const record: AdminCredential = {
      salt,
      hash,
      claimedAt: new Date().toISOString(),
    };

    try {
      fs.writeFileSync(ADMIN_FILE, JSON.stringify(record, null, 2), {flag: 'wx', encoding: 'utf8'});
    } catch (err: unknown) {
      const code = err && typeof err === 'object' && 'code' in err ? err.code : '';
      if (code === 'EEXIST') {
        res.status(409).json({ok: false, error: 'Admin password has already been claimed.'});
        return;
      }
      res.status(500).json({ok: false, error: 'Unable to save admin password.'});
      return;
    }

    res.status(201).json({ok: true, token: signToken()});
  });

  app.post('/api/admin/login', (req, res) => {
    const rawPassword = typeof req.body?.password === 'string' ? req.body.password.trim() : '';
    if (!rawPassword || rawPassword.length > 128) {
      res.status(400).json({ok: false, error: 'Password is required.'});
      return;
    }
    const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
    if (!envPasscode && !readAdminCredential()) {
      res.status(409).json({ok: false, error: 'Admin password has not been configured yet.'});
      return;
    }
    if (!verifyPassword(rawPassword)) {
      res.status(401).json({ok: false, error: 'Incorrect password.'});
      return;
    }
    res.json({ok: true, token: signToken()});
  });

  app.post('/api/messages', (req, res) => {
    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
    const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

    if (name.length < 2 || name.length > 120) {
      res.status(400).json({ok: false, error: 'Name must be between 2 and 120 characters.'});
      return;
    }
    if (!EMAIL_REGEX.test(email) || email.length > 180) {
      res.status(400).json({ok: false, error: 'Please enter a valid email address.'});
      return;
    }
    if (message.length < 5 || message.length > 4000) {
      res.status(400).json({ok: false, error: 'Message must be between 5 and 4000 characters.'});
      return;
    }

    const entry: StoredMessage = {
      id: crypto.randomUUID(),
      name,
      email,
      message,
      receivedAt: new Date().toISOString(),
    };

    const existing = readMessages();
    existing.unshift(entry);
    writeMessages(existing);

    res.status(201).json({ok: true, id: entry.id});
  });

  app.get('/api/messages', requireAdmin, (_req, res) => {
    const messages = readMessages();
    res.json({ok: true, messages});
  });

  app.delete('/api/messages/:id', requireAdmin, (req, res) => {
    const id = typeof req.params.id === 'string' ? req.params.id.trim() : '';
    if (!/^[a-zA-Z0-9-]{8,64}$/.test(id)) {
      res.status(400).json({ok: false, error: 'Invalid message ID.'});
      return;
    }
    const existing = readMessages();
    const filtered = existing.filter((m) => m.id !== id);
    if (filtered.length === existing.length) {
      res.status(404).json({ok: false, error: 'Message not found.'});
      return;
    }
    writeMessages(filtered);
    res.json({ok: true});
  });

  if (process.env.NODE_ENV !== 'production') {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
