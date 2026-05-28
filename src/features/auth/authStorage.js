import { readJson, writeJson } from '../../lib/storage';

const USERS_KEY = 'users';
const SESSION_KEY = 'session';

export function getUsers() {
  return readJson(USERS_KEY, []);
}

export function saveUsers(users) {
  writeJson(USERS_KEY, users);
}

export function getSession() {
  return readJson(SESSION_KEY, null);
}

export function setSession(session) {
  writeJson(SESSION_KEY, session);
}

export function signOut() {
  setSession(null);
}

