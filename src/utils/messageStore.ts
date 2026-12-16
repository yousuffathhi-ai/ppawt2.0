export const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbxdga7kc28lgUOXhycbb4d5lZfV57Un75d-GroeWNx01ertFs4jOarWfzVVHhnS4lBfvA/exec';

export interface StoredMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  receivedAt: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function saveContactMessage(input: {
  name: string;
  email: string;
  message: string;
}): Promise<{ok: true} | {ok: false; error: string}> {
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

  const res = await fetch(GOOGLE_SCRIPT_URL, {
    method: 'POST',
    body: JSON.stringify({name, email, message}),
  });

  if (!res.ok) {
    return {ok: false, error: 'Failed to submit message.'};
  }

  const text = await res.text();
  if (text) {
    try {
      const parsed = JSON.parse(text) as {ok?: boolean; error?: string};
      if (parsed.ok === false) {
        return {ok: false, error: parsed.error || 'Failed to submit message.'};
      }
    } catch {
      // Non-JSON 2xx response from Apps Script is treated as success
    }
  }

  return {ok: true};
}

export async function fetchSheetMessages(
  password: string,
): Promise<{ok: true; messages: StoredMessage[]} | {ok: false; error: string}> {
  const cleanPassword = String(password || '').trim();
  if (!cleanPassword) {
    return {ok: false, error: 'Please enter the admin password.'};
  }

  const res = await fetch(GOOGLE_SCRIPT_URL, {
    method: 'POST',
    body: JSON.stringify({action: 'getMessages', password: cleanPassword}),
  });

  if (!res.ok) {
    return {ok: false, error: 'Connection error while loading messages.'};
  }

  const data = (await res.json()) as {
    ok?: boolean;
    messages?: StoredMessage[];
    error?: string;
  };

  if (!data || !data.ok) {
    return {ok: false, error: (data && data.error) || 'Incorrect password. Please try again.'};
  }

  return {ok: true, messages: Array.isArray(data.messages) ? data.messages : []};
}

export async function deleteSheetMessage(
  password: string,
  id: string,
): Promise<{ok: true} | {ok: false; error: string}> {
  const cleanPassword = String(password || '').trim();
  const cleanId = String(id || '').trim();
  if (!cleanPassword || !cleanId) {
    return {ok: false, error: 'Missing required fields.'};
  }

  const res = await fetch(GOOGLE_SCRIPT_URL, {
    method: 'POST',
    body: JSON.stringify({action: 'deleteMessage', password: cleanPassword, id: cleanId}),
  });

  if (!res.ok) {
    return {ok: false, error: 'Unable to delete message.'};
  }

  const data = (await res.json()) as {ok?: boolean; error?: string};
  if (!data || data.ok === false) {
    return {ok: false, error: (data && data.error) || 'Unable to delete message.'};
  }

  return {ok: true};
}
