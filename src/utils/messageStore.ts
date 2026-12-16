export interface StoredMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  receivedAt: string;
}

const MESSAGES_KEY = 'ppawt_messages_v1';
const ADMIN_HASH_KEY = 'ppawt_admin_hash_v1';

// SHA-256 of "ppawt_receiver:ppawt@232@twapp"
const DEFAULT_ADMIN_HASH =
  'da5317289dd25c7fbb51744ead7eea2eb3490699c727f1bb83fcbde7fb74e59f';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function getStoredMessages(): StoredMessage[] {
  try {
    const raw = window.localStorage.getItem(MESSAGES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveContactMessage(input: {
  name: string;
  email: string;
  message: string;
}): {ok: true; entry: StoredMessage} | {ok: false; error: string} {
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();

  if (name.length < 2 || name.length > 120) {
    return {ok: false, error: 'Name must be between 2 and 120 characters.'};
  }
  if (!EMAIL_REGEX.test(email) || email.length > 180) {
    return {ok: false, error: 'Please enter a valid email address.'};
  }
  if (message.length < 5 || message.length > 4000) {
    return {ok: false, error: 'Message must be between 5 and 4000 characters.'};
  }

  const entry: StoredMessage = {
    id:
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
    name,
    email,
    message,
    receivedAt: new Date().toISOString(),
  };

  const existing = getStoredMessages();
  existing.unshift(entry);
  window.localStorage.setItem(MESSAGES_KEY, JSON.stringify(existing));

  return {ok: true, entry};
}

export function deleteStoredMessage(id: string): void {
  const existing = getStoredMessages();
  const filtered = existing.filter((m) => m.id !== id);
  window.localStorage.setItem(MESSAGES_KEY, JSON.stringify(filtered));
}

async function hashPassword(password: string): Promise<string> {
  const data = new TextEncoder().encode(`ppawt_receiver:${password}`);
  const digest = await window.crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function verifyAdminPassword(password: string): Promise<boolean> {
  const storedHash = window.localStorage.getItem(ADMIN_HASH_KEY) || DEFAULT_ADMIN_HASH;
  const hash = await hashPassword(password.trim());
  return hash === storedHash;
}
