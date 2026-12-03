import {
  clearAccessToken,
  getAccessToken,
  markAuthReady,
  setAccessToken,
} from "../authToken.js";

const getApiBaseUrl = () =>
  import.meta.env.VITE_API_BASE_URL?.trim().replace(/\/+$/, "");

let sessionRestorePromise;
let tokenRefreshPromise;

async function refreshAccessToken() {
  if (tokenRefreshPromise) return tokenRefreshPromise;

  tokenRefreshPromise = (async () => {
    const apiBaseUrl = getApiBaseUrl();
    if (!apiBaseUrl) {
      clearAccessToken();
      return null;
    }

    try {
      const response = await fetch(`${apiBaseUrl}/user/refresh`, {
        method: "POST",
        credentials: "include",
      });
      const payload = await response.json().catch(() => null);
      if (response.ok && typeof payload?.access_token === "string" && payload.access_token) {
        setAccessToken(payload.access_token);
        return payload.access_token;
      }
    } catch {
      // Clear the expired token if the refresh service is unreachable.
    }

    clearAccessToken();
    return null;
  })().finally(() => {
    tokenRefreshPromise = null;
  });

  return tokenRefreshPromise;
}

async function fetchWithAccessToken(url, options = {}) {
  let accessToken = getAccessToken();
  if (!accessToken) throw new Error("You need to sign in to continue.");

  const sendRequest = (token) => fetch(url, {
    ...options,
    headers: { ...options.headers, Authorization: `Bearer ${token}` },
  });

  let response = await sendRequest(accessToken);
  if (response.status !== 401) return response;

  accessToken = await refreshAccessToken();
  if (!accessToken) return response;

  response = await sendRequest(accessToken);
  return response;
}

export function restoreSession() {
  if (sessionRestorePromise) return sessionRestorePromise;

  sessionRestorePromise = (async () => {
    const apiBaseUrl = getApiBaseUrl();

    if (!apiBaseUrl) {
      markAuthReady();
      return;
    }

    try {
      await refreshAccessToken();
    } catch {
      clearAccessToken();
    }
  })();

  return sessionRestorePromise;
}

export async function loginUser({ email, password }) {
  const apiBaseUrl = getApiBaseUrl();

  if (!apiBaseUrl) {
    throw new Error("Set VITE_API_BASE_URL in the project .env file first.");
  }

  let response;

  try {
    response = await fetch(`${apiBaseUrl}/user/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ email, password }),
    });
  } catch {
    throw new Error("Could not reach the login service. Check the API URL and try again.");
  }

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(payload?.message || "Unable to log in. Please try again.");
  }

  if (typeof payload?.access_token !== "string" || !payload.access_token) {
    throw new Error("The login response did not include an access token.");
  }

  setAccessToken(payload.access_token);
  return payload;
}

export async function logoutUser() {
  const apiBaseUrl = getApiBaseUrl();

  try {
    if (apiBaseUrl) {
      await fetch(`${apiBaseUrl}/user/logout`, {
        method: "POST",
        credentials: "include",
      });
    }
  } catch {
    // Clear local authentication even if the logout service is unreachable.
  } finally {
    clearAccessToken();
  }
}

export async function getCurrentUser() {
  const apiBaseUrl = getApiBaseUrl();
  const accessToken = getAccessToken();

  if (!apiBaseUrl) {
    throw new Error("Set VITE_API_BASE_URL in the project .env file first.");
  }

  if (!accessToken) {
    throw new Error("You need to sign in to view your account.");
  }

  let response;

  try {
    response = await fetchWithAccessToken(`${apiBaseUrl}/user/me`, {
      method: "GET",
      credentials: "include",
    });
  } catch {
    throw new Error("Could not reach the user service. Check the API URL and try again.");
  }

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(payload?.message || "Unable to load your account details.");
  }

  if (!payload?.userData) {
    throw new Error("The user response did not include user data.");
  }

  return payload.userData;
}

export async function getAllUsers({
  page = 1,
  limit = 10,
  sortBy = "id",
  sortOrder = "asc",
} = {}) {
  const apiBaseUrl = getApiBaseUrl();
  const accessToken = getAccessToken();

  if (!apiBaseUrl) {
    throw new Error("Set VITE_API_BASE_URL in the project .env file first.");
  }

  if (!accessToken) {
    throw new Error("You need to sign in to view users.");
  }

  let response;

  try {
    const query = new URLSearchParams({ page, limit, sortBy, sortOrder });
    response = await fetchWithAccessToken(`${apiBaseUrl}/user/all-users?${query}`, {
      method: "GET",
    });
  } catch {
    throw new Error("Could not reach the user service. Check the API URL and try again.");
  }

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      payload?.message ||
        (response.status === 403
          ? "You need administrator access to view users."
          : "Unable to load users. Please try again."),
    );
  }

  if (!Array.isArray(payload?.userData)) {
    throw new Error("The users response did not include a user list.");
  }

  return { users: payload.userData, pagination: payload.pagination };
}

async function readApiError(response, fallback) {
  const payload = await response.json().catch(() => null);
  return new Error(payload?.message || fallback);
}

export async function createUser(userData) {
  const apiBaseUrl = getApiBaseUrl();
  if (!apiBaseUrl) throw new Error("Set VITE_API_BASE_URL in the project .env file first.");

  let response;
  try {
    response = await fetchWithAccessToken(`${apiBaseUrl}/user/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });
  } catch {
    throw new Error("Could not reach the user service. Check the API URL and try again.");
  }

  if (!response.ok) throw await readApiError(response, "Unable to create the user.");
  return response.json();
}

export async function downloadBulkUsersTemplate() {
  const apiBaseUrl = getApiBaseUrl();
  if (!apiBaseUrl) throw new Error("Set VITE_API_BASE_URL in the project .env file first.");

  let response;
  try {
    response = await fetch(`${apiBaseUrl}/init/bulkusersdownload`);
  } catch {
    throw new Error("Could not reach the user service. Check the API URL and try again.");
  }

  if (!response.ok) throw await readApiError(response, "Unable to download the user template.");
  return response.blob();
}

export async function uploadBulkUsers(file) {
  const apiBaseUrl = getApiBaseUrl();
  if (!apiBaseUrl) throw new Error("Set VITE_API_BASE_URL in the project .env file first.");

  const formData = new FormData();
  formData.append("bulk_upload_template", file);

  let response;
  try {
    response = await fetchWithAccessToken(`${apiBaseUrl}/init/bulkusersupload`, {
      method: "POST",
      body: formData,
    });
  } catch {
    throw new Error("Could not reach the user service. Check the API URL and try again.");
  }

  if (!response.ok) throw await readApiError(response, "Unable to upload users.");
  return response.json();
}
