import { createRecord, getRecord, getCurrentMockUser, listRecords, setCurrentMockUser } from "../data/mock/index.js";

const SESSION_KEY = "spacescord.mock.session.v1";

function normalizeEmail(value) {
  return String(value ?? "").trim().toLowerCase();
}

function toAuthUser(profile) {
  if (!profile) return null;
  return {
    id: profile.id,
    email: profile.email,
    isMockUser: true,
    user_metadata: {
      display_name: profile.display_name,
      username: profile.username
    }
  };
}

function saveSession(profile) {
  const user = toAuthUser(profile);
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({ user }));
  } catch {
    // Private browsing or storage restrictions should not block the in-memory demo.
  }
  setCurrentMockUser(profile.id);
  return user;
}

function clearSession() {
  try { sessionStorage.removeItem(SESSION_KEY); } catch { /* Storage is optional. */ }
}

export const mockAuth = Object.freeze({
  async signIn({ email, password }) {
    const normalizedEmail = normalizeEmail(email);
    if (!normalizedEmail || !password) return { user: null, error: new Error("Enter your email and password.") };
    const profile = listRecords("users", (user) => normalizeEmail(user.email) === normalizedEmail)[0];
    if (!profile) return { user: null, error: new Error("No demo account matches that email. Create a temporary account first.") };
    return { user: saveSession(profile), error: null };
  },

  async signUp({ email, password, displayName, username }) {
    const normalizedEmail = normalizeEmail(email);
    const normalizedUsername = String(username ?? "").trim().toLowerCase();
    if (!normalizedEmail || !password) return { user: null, error: new Error("Email and password are required.") };
    if (password.length < 8) return { user: null, error: new Error("Password must be at least 8 characters.") };
    if (listRecords("users", (user) => normalizeEmail(user.email) === normalizedEmail).length) {
      return { user: null, error: new Error("An account with that email already exists in this demo session.") };
    }
    if (listRecords("users", (user) => user.username === normalizedUsername).length) {
      return { user: null, error: new Error("That username is already taken. Choose another one.") };
    }
    const profile = createRecord("users", {
      email: normalizedEmail,
      username: normalizedUsername,
      display_name: String(displayName ?? "").trim() || normalizedUsername,
      avatar_url: null,
      bio: "",
      status: "online",
      custom_status: "",
      created_at: new Date().toISOString()
    });
    createRecord("settings", {
      user_id: profile.id,
      theme: "dark",
      accent_color: "#5865F2",
      density: "comfortable",
      reduced_motion: false,
      profile_visibility: "discoverable",
      notification_sound: true
    });
    return { user: saveSession(profile), error: null };
  },

  async getSession() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null");
      const id = saved?.user?.id;
      if (!id) return { user: null };
      let profile = getRecord("users", id);
      if (!profile && saved.user.email) {
        profile = createRecord("users", {
          id,
          email: saved.user.email,
          username: saved.user.user_metadata?.username || saved.user.email.split("@")[0],
          display_name: saved.user.user_metadata?.display_name || saved.user.email.split("@")[0],
          avatar_url: null,
          bio: "",
          status: "online",
          custom_status: "",
          created_at: new Date().toISOString()
        });
      }
      if (profile) {
        setCurrentMockUser(profile.id);
        return { user: toAuthUser(profile) };
      }
    } catch {
      // Invalid or unavailable session storage is treated as a signed-out state.
    }
    clearSession();
    return { user: null };
  },

  async signOut() {
    clearSession();
    return { error: null };
  },

  getCurrentUser: getCurrentMockUser
});
