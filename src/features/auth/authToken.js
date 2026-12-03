let authState = { accessToken: null, isReady: false };
const listeners = new Set();

function notify() {
  listeners.forEach((listener) => listener());
}

export function subscribeToAccessToken(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setAccessToken(token) {
  authState = { accessToken: token, isReady: true };
  notify();
}

export function getAccessToken() {
  return authState.accessToken;
}

export function getAuthState() {
  return authState;
}

export function markAuthReady() {
  if (authState.isReady) return;
  authState = { ...authState, isReady: true };
  notify();
}

export function clearAccessToken() {
  authState = { accessToken: null, isReady: true };
  notify();
}
