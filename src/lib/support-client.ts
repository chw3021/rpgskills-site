import { initializeApp, setLogLevel } from 'firebase/app';
import {
  browserPopupRedirectResolver, GoogleAuthProvider, initializeAuth,
  inMemoryPersistence, signInWithPopup, signOut,
} from 'firebase/auth';
import {
  endBefore, get, getDatabase, limitToLast, orderByChild, query, ref,
  serverTimestamp, update,
} from 'firebase/database';

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};
if (!config.databaseURL || !config.apiKey) throw new Error('SUPPORT_UNAVAILABLE');

// Use a separate in-memory auth session. Never persist support data or log paths containing receipts.
setLogLevel('silent');
const app = initializeApp(config, 'project-help');
const auth = initializeAuth(app, { persistence: inMemoryPersistence });
const db = getDatabase(app);
const desk = ref(db, 'hubSupport');
const tickets = ref(db, 'hubSupport/tickets');
const keyPattern = /^[a-f0-9]{48}$/;
function ticket(id: string) {
  if (!keyPattern.test(id)) throw new Error('INVALID_CODE');
  return ref(db, 'hubSupport/tickets/' + id);
}

export function newCode() {
  return Array.from(crypto.getRandomValues(new Uint8Array(24)), v => v.toString(16).padStart(2, '0')).join('');
}

type RequestData = { project: string; language: string; kind: string; system?: string; message: string };
export async function submit(id: string, fields: RequestData, notificationEmail = '') {
  ticket(id);
  // Each new ticket must atomically consume one of the 12 server-enforced minute slots.
  const start = crypto.getRandomValues(new Uint8Array(1))[0] % 12;
  for (let i = 0; i < 12; i++) {
    const slot = String((start + i) % 12);
    try {
      await update(desk, {
        ['tickets/' + id]: { ...fields, slot, createdAt: serverTimestamp() },
        ['mail/incoming/' + id]: serverTimestamp(),
        ...(notificationEmail ? {
          ['mail/recipients/' + id]: { email: notificationEmail, language: fields.language },
        } : {}),
        ['limits/' + slot]: { receipt: id, at: serverTimestamp() },
      });
      return;
    } catch (err) {
      if ((err as { code?: string }).code !== 'PERMISSION_DENIED') throw err;
    }
  }
  throw new Error('BUSY');
}

export type Entry = RequestData & { createdAt: number; reply?: { text: string; at: number } };
export async function lookup(id: string): Promise<Entry> {
  const snap = await get(ticket(id));
  if (!snap.exists()) throw new Error('NOT_FOUND');
  return snap.val();
}
export function erase(id: string) {
  ticket(id);
  return update(desk, {
    ['tickets/' + id]: null,
    ['mail/incoming/' + id]: null,
    ['mail/replies/' + id]: null,
    ['mail/recipients/' + id]: null,
  });
}

export async function login() {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const { user } = await signInWithPopup(auth, provider, browserPopupRedirectResolver);
  try {
    const allowed = await get(ref(db, 'hubSupport/admins/' + user.uid));
    if (allowed.val() !== true) throw new Error('NOT_ADMIN');
  } catch (error) {
    await signOut(auth);
    throw error;
  }
}
export const logout = () => signOut(auth);
export async function inbox(before?: { createdAt: number; id: string }) {
  const cursor = before ? [endBefore(before.createdAt, before.id)] : [];
  const snap = await get(query(tickets, orderByChild('createdAt'), ...cursor, limitToLast(40)));
  const records: (Entry & { id: string })[] = [];
  snap.forEach(item => { records.push({ ...item.val(), id: item.key }); });
  return records.reverse();
}
export async function answer(id: string, text: string) {
  ticket(id);
  const item = await lookup(id);
  await update(desk, {
    ['tickets/' + id + '/reply']: { text: text.trim(), at: serverTimestamp() },
    ...(!item.reply ? { ['mail/replies/' + id]: serverTimestamp() } : {}),
  });
}
