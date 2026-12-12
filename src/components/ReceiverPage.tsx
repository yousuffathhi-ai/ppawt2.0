import {Lock, RefreshCw, Trash2} from 'lucide-react';
import {useCallback, useEffect, useState, type FormEvent} from 'react';
import type {Language, SiteCopy} from '../data/translations';

interface ReceivedMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  receivedAt: string;
}

interface ReceiverPageProps {
  copy: SiteCopy;
  language: Language;
  adminToken: string | null;
  onSetAdminToken: (token: string | null) => void;
}

type AuthMode = 'loading' | 'env' | 'claimed' | 'unclaimed';

export function ReceiverPage({
  copy,
  language,
  adminToken,
  onSetAdminToken,
}: ReceiverPageProps) {
  const [authMode, setAuthMode] = useState<AuthMode>('loading');
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  const [messages, setMessages] = useState<ReceivedMessage[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [messagesError, setMessagesError] = useState('');
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const checkStatus = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/status');
      const data = (await res.json()) as {ok?: boolean; mode?: AuthMode};
      if (res.ok && data.ok && data.mode) {
        setAuthMode(data.mode);
      } else {
        setAuthMode('claimed');
      }
    } catch {
      setAuthMode('claimed');
    }
  }, []);

  const loadMessages = useCallback(
    async (token: string) => {
      setLoadingMessages(true);
      setMessagesError('');
      try {
        const res = await fetch('/api/messages', {
          headers: {Authorization: `Bearer ${token}`},
        });
        const data = (await res.json()) as {
          ok?: boolean;
          messages?: ReceivedMessage[];
          error?: string;
        };
        if (res.status === 401) {
          onSetAdminToken(null);
          setAuthError(data.error || 'Session expired. Please sign in again.');
          return;
        }
        if (!res.ok || !data.ok) {
          setMessagesError(data.error || 'Unable to load messages.');
          return;
        }
        setMessages(data.messages || []);
      } catch {
        setMessagesError('Connection error while loading messages.');
      } finally {
        setLoadingMessages(false);
      }
    },
    [onSetAdminToken],
  );

  useEffect(() => {
    void checkStatus();
  }, [checkStatus]);

  useEffect(() => {
    if (adminToken) {
      void loadMessages(adminToken);
    }
  }, [adminToken, loadMessages]);

  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthBusy(true);

    const endpoint = authMode === 'unclaimed' ? '/api/admin/claim' : '/api/admin/login';

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({password: passwordInput}),
      });
      const data = (await res.json()) as {ok?: boolean; token?: string; error?: string};

      if (!res.ok || !data.ok || !data.token) {
        setAuthError(data.error || 'Authentication failed.');
        if (res.status === 409) {
          void checkStatus();
        }
        return;
      }

      setPasswordInput('');
      if (authMode === 'unclaimed') {
        setAuthMode('claimed');
      }
      onSetAdminToken(data.token);
    } catch {
      setAuthError('Connection error. Please try again.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!adminToken) return;
    setDeletingId(id);
    setMessagesError('');
    try {
      const res = await fetch(`/api/messages/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: {Authorization: `Bearer ${adminToken}`},
      });
      if (res.status === 401) {
        onSetAdminToken(null);
        return;
      }
      if (!res.ok) {
        const data = (await res.json()) as {error?: string};
        setMessagesError(data.error || 'Failed to delete message.');
        return;
      }
      setMessages((prev) => prev.filter((item) => item.id !== id));
      setPendingDeleteId(null);
    } catch {
      setMessagesError('Connection error while deleting message.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleLogout = () => {
    onSetAdminToken(null);
    setMessages([]);
    setPendingDeleteId(null);
    setAuthError('');
  };

  const formatTimestamp = (iso: string) => {
    try {
      return new Intl.DateTimeFormat(language === 'ta' ? 'ta-LK' : 'en-GB', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  };

  return (
    <div>
      <section className="bg-[#25473A] text-white py-12 sm:py-16 px-4 sm:px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h1
            style={{textWrap: 'balance'}}
            className="font-display text-3xl sm:text-5xl font-semibold"
          >
            {copy.receiverTitle}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#E0EFE7] max-w-2xl mx-auto leading-relaxed">
            {copy.receiverSubtitle}
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#FBF9F5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {!adminToken ? (
            <div className="max-w-md mx-auto bg-white border border-[#E7E2D8] rounded-lg p-7 sm:p-9 text-center">
              <div className="w-11 h-11 rounded-full bg-[#E8F5E9] text-[#1E3A2F] flex items-center justify-center mx-auto mb-4">
                <Lock className="w-5 h-5" aria-hidden="true" />
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E3A2F]">
                {authMode === 'unclaimed' ? copy.adminClaimTitle : copy.adminAccessTitle}
              </h2>
              <p className="mt-2 text-sm text-[#57534E] leading-relaxed">
                {authMode === 'unclaimed' ? copy.adminClaimDesc : copy.adminLoginDesc}
              </p>

              <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
                <label htmlFor="admin-password" className="sr-only">
                  {authMode === 'unclaimed'
                    ? copy.adminNewPasswordPlaceholder
                    : copy.adminPasswordPlaceholder}
                </label>
                <input
                  id="admin-password"
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder={
                    authMode === 'unclaimed'
                      ? copy.adminNewPasswordPlaceholder
                      : copy.adminPasswordPlaceholder
                  }
                  required
                  minLength={authMode === 'unclaimed' ? 6 : 1}
                  maxLength={128}
                  disabled={authMode === 'loading' || authBusy}
                  className="w-full px-4 py-3 rounded border border-[#D6D3CD] bg-[#FBF9F5] text-[#1C1917] text-sm sm:text-base focus:outline-none focus:border-[#2E7D32] focus:ring-2 focus:ring-[#2E7D32]/20"
                />

                <button
                  type="submit"
                  disabled={authMode === 'loading' || authBusy}
                  className="w-full py-3 px-5 rounded bg-[#2E7D32] text-white text-sm font-semibold hover:bg-[#256428] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {authMode === 'unclaimed' ? copy.claimBtn : copy.unlockBtn}
                </button>
              </form>

              {authError && (
                <p role="alert" className="mt-4 text-sm font-semibold text-[#B91C1C]">
                  {authError}
                </p>
              )}
            </div>
          ) : (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E7E2D8]">
                <p className="text-sm sm:text-base font-semibold text-[#1E3A2F] tabular-nums">
                  {loadingMessages
                    ? copy.loadingMessages
                    : `${copy.messageCountLabel}: ${messages.length}`}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => void loadMessages(adminToken)}
                    disabled={loadingMessages}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded bg-[#2E7D32] text-white text-xs sm:text-sm font-semibold hover:bg-[#256428] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <RefreshCw className="w-4 h-4" aria-hidden="true" />
                    <span>{copy.refreshBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded border border-[#D6D3CD] bg-white text-[#1E3A2F] text-xs sm:text-sm font-semibold hover:bg-[#F3EFE6] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Lock className="w-4 h-4" aria-hidden="true" />
                    <span>{copy.logoutBtn}</span>
                  </button>
                </div>
              </div>

              {messagesError && (
                <p role="alert" className="mt-4 text-sm font-semibold text-[#B91C1C]">
                  {messagesError}
                </p>
              )}

              {!loadingMessages && messages.length === 0 ? (
                <div className="mt-8 bg-white border border-[#E7E2D8] rounded-lg p-10 text-center text-[#57534E]">
                  {copy.noMessages}
                </div>
              ) : (
                <div className="mt-6 space-y-4">
                  {messages.map((item) => (
                    <article
                      key={item.id}
                      className="bg-white border border-[#E7E2D8] rounded-lg p-6"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div>
                          <h2 className="font-display text-xl font-semibold text-[#1E3A2F]">
                            {item.name}
                          </h2>
                          <p className="text-sm text-[#2E7D32]">
                            <a href={`mailto:${item.email}`} className="hover:underline">
                              {item.email}
                            </a>
                          </p>
                        </div>
                        <p className="text-xs text-[#57534E] tabular-nums">
                          {copy.receivedAtLabel} · {formatTimestamp(item.receivedAt)}
                        </p>
                      </div>

                      <p className="mt-4 text-sm sm:text-base text-[#292524] whitespace-pre-wrap leading-relaxed">
                        {item.message}
                      </p>

                      <div className="mt-5 pt-4 border-t border-[#F0ECE3] flex items-center justify-end gap-2">
                        {pendingDeleteId === item.id ? (
                          <>
                            <button
                              type="button"
                              onClick={() => setPendingDeleteId(null)}
                              disabled={deletingId === item.id}
                              className="px-3 py-1.5 rounded border border-[#D6D3CD] text-xs font-semibold text-[#44403C] hover:bg-[#F3EFE6] cursor-pointer"
                            >
                              {copy.cancelBtn}
                            </button>
                            <button
                              type="button"
                              onClick={() => void handleDelete(item.id)}
                              disabled={deletingId === item.id}
                              className="px-3 py-1.5 rounded bg-[#B91C1C] text-white text-xs font-semibold hover:bg-[#991B1B] disabled:opacity-60 cursor-pointer"
                            >
                              {copy.confirmDeleteText}
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setPendingDeleteId(item.id)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#E7E2D8] text-xs font-semibold text-[#57534E] hover:text-[#B91C1C] hover:border-[#FCA5A5] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{copy.deleteBtn}</span>
                          </button>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
