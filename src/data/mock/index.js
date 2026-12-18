/**
 * SpacesCord mock-data foundation.
 *
 * This module is intentionally browser-local and in-memory:
 * - No Supabase imports, requests, auth, realtime, or storage.
 * - Seed records use stable IDs and consistent relationships.
 * - Mutations affect this runtime store only and reset on page reload.
 *
 * Feature modules should consume domain services from this module rather
 * than importing a database client directly during the mock-UI phase.
 */

const clone = (value) => structuredClone(value);

const seed = {
  currentUserId: "user_aevryn",
  users: [
    {
      id: "user_aevryn",
      email: "aevryn@spacescord.local",
      username: "aevryn",
      display_name: "Aevryn",
      avatar_url: null,
      bio: "Exploring new spaces.",
      status: "online",
      custom_status: "Building something new",
      created_at: "2026-10-01T08:00:00.000Z"
    },
    {
      id: "user_nova",
      email: "nova@spacescord.local",
      username: "nova",
      display_name: "Nova",
      avatar_url: null,
      bio: "Science, games, and late-night conversations.",
      status: "online",
      custom_status: "Available",
      created_at: "2026-10-04T08:00:00.000Z"
    },
    {
      id: "user_kael",
      email: "kael@spacescord.local",
      username: "kael",
      display_name: "Kael",
      avatar_url: null,
      bio: "Community host.",
      status: "idle",
      custom_status: "",
      created_at: "2026-10-08T08:00:00.000Z"
    },
    {
      id: "user_lyra",
      email: "lyra@spacescord.local",
      username: "lyra",
      display_name: "Lyra",
      avatar_url: null,
      bio: "Digital artist and music fan.",
      status: "dnd",
      custom_status: "Focusing",
      created_at: "2026-10-12T08:00:00.000Z"
    }
  ],
  friendships: [
    { id: "friendship_aevryn_nova", user_low_id: "user_aevryn", user_high_id: "user_nova", created_at: "2026-11-01T09:00:00.000Z" },
    { id: "friendship_aevryn_kael", user_low_id: "user_aevryn", user_high_id: "user_kael", created_at: "2026-11-03T09:00:00.000Z" }
  ],
  friendRequests: [
    { id: "request_lyra_aevryn", sender_id: "user_lyra", receiver_id: "user_aevryn", status: "pending", created_at: "2026-12-15T10:00:00.000Z" }
  ],
  blockedUsers: [],
  conversations: [
    { id: "conversation_nova", type: "direct", name: null, participant_ids: ["user_aevryn", "user_nova"], updated_at: "2026-12-18T09:20:00.000Z" },
    { id: "conversation_group", type: "group", name: "Orbit Explorers", participant_ids: ["user_aevryn", "user_nova", "user_kael"], updated_at: "2026-12-17T15:10:00.000Z" }
  ],
  messages: [
    { id: "message_nova_1", conversation_id: "conversation_nova", sender_id: "user_nova", content: "Hey! How is the project going?", created_at: "2026-12-18T09:15:00.000Z", edited_at: null, deleted_at: null, reactions: [] },
    { id: "message_nova_2", conversation_id: "conversation_nova", sender_id: "user_aevryn", content: "Making progress on the interface.", created_at: "2026-12-18T09:20:00.000Z", edited_at: null, deleted_at: null, reactions: [] },
    { id: "message_group_1", conversation_id: "conversation_group", sender_id: "user_kael", content: "Welcome to the group!", created_at: "2026-12-17T15:10:00.000Z", edited_at: null, deleted_at: null, reactions: [] }
  ],
  communities: [
    { id: "community_stargazers", name: "Stargazers", description: "A place for astronomy and science discussions.", owner_id: "user_kael", visibility: "public", created_at: "2026-09-20T12:00:00.000Z" },
    { id: "community_arcade", name: "The Arcade", description: "Games, events, and community nights.", owner_id: "user_aevryn", visibility: "public", created_at: "2026-10-10T12:00:00.000Z" }
  ],
  communityMembers: [
    { id: "member_stargazers_aevryn", community_id: "community_stargazers", user_id: "user_aevryn", joined_at: "2026-10-01T12:00:00.000Z" },
    { id: "member_stargazers_kael", community_id: "community_stargazers", user_id: "user_kael", joined_at: "2026-09-20T12:00:00.000Z" },
    { id: "member_arcade_aevryn", community_id: "community_arcade", user_id: "user_aevryn", joined_at: "2026-10-10T12:00:00.000Z" },
    { id: "member_arcade_nova", community_id: "community_arcade", user_id: "user_nova", joined_at: "2026-10-11T12:00:00.000Z" }
  ],
  channels: [
    { id: "channel_stargazers_general", community_id: "community_stargazers", name: "general", channel_type: "text", category: "COMMUNITY", position: 0 },
    { id: "channel_stargazers_space", community_id: "community_stargazers", name: "deep-space", channel_type: "text", category: "DISCUSSIONS", position: 1 },
    { id: "channel_arcade_general", community_id: "community_arcade", name: "general", channel_type: "text", category: "COMMUNITY", position: 0 },
    { id: "channel_arcade_voice", community_id: "community_arcade", name: "Lounge", channel_type: "voice", category: "VOICE", position: 1 }
  ],
  channelMessages: [
    { id: "channel_message_1", channel_id: "channel_stargazers_general", sender_id: "user_kael", content: "Welcome to Stargazers!", created_at: "2026-12-16T08:00:00.000Z" },
    { id: "channel_message_2", channel_id: "channel_stargazers_general", sender_id: "user_aevryn", content: "Happy to be here.", created_at: "2026-12-16T08:05:00.000Z" },
    { id: "channel_message_3", channel_id: "channel_arcade_general", sender_id: "user_nova", content: "Anyone up for a game later?", created_at: "2026-12-17T18:30:00.000Z" }
  ],
  roles: [
    { id: "role_stargazers_member", community_id: "community_stargazers", name: "Member", color: "#949BA4", position: 0, is_default: true, is_managed: true },
    { id: "role_stargazers_moderator", community_id: "community_stargazers", name: "Moderator", color: "#5865F2", position: 1, is_default: false, is_managed: false },
    { id: "role_arcade_member", community_id: "community_arcade", name: "Member", color: "#949BA4", position: 0, is_default: true, is_managed: true }
  ],
  memberRoles: [
    { id: "member_role_1", community_id: "community_stargazers", user_id: "user_aevryn", role_id: "role_stargazers_member" },
    { id: "member_role_2", community_id: "community_stargazers", user_id: "user_kael", role_id: "role_stargazers_moderator" },
    { id: "member_role_3", community_id: "community_arcade", user_id: "user_aevryn", role_id: "role_arcade_member" }
  ],
  notifications: [
    { id: "notification_friend_1", user_id: "user_aevryn", category: "friend", title: "New friend request", body: "Lyra sent you a friend request.", data: { type: "friend_request" }, created_at: "2026-12-15T10:00:00.000Z", read_at: null, archived_at: null },
    { id: "notification_dm_1", user_id: "user_aevryn", category: "dm", title: "New message", body: "Nova: Hey! How is the project going?", data: { type: "message", conversation_id: "conversation_nova" }, created_at: "2026-12-18T09:15:00.000Z", read_at: "2026-12-18T09:30:00.000Z", archived_at: null }
  ],
  settings: [
    { id: "settings_aevryn", user_id: "user_aevryn", theme: "dark", accent_color: "#5865F2", density: "comfortable", reduced_motion: false, profile_visibility: "discoverable", notification_sound: true }
  ]
};

const collectionNames = Object.keys(seed).filter((key) => Array.isArray(seed[key]));
let state = clone(seed);
const listeners = new Set();

function notify(change) {
  for (const listener of listeners) listener(clone(change), getSnapshot());
}

function assertCollection(name) {
  if (!collectionNames.includes(name)) {
    throw new TypeError(`Unknown mock collection: ${name}`);
  }
}

function createId(prefix = "mock") {
  const random = globalThis.crypto?.randomUUID?.();
  return random ? `${prefix}_${random}` : `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export function getSnapshot() {
  return clone(state);
}

export function getCurrentMockUser() {
  return clone(state.users.find((user) => user.id === state.currentUserId) ?? null);
}

export function listRecords(collection, predicate = () => true) {
  assertCollection(collection);
  return clone(state[collection].filter(predicate));
}

export function getRecord(collection, id) {
  assertCollection(collection);
  return clone(state[collection].find((record) => record.id === id) ?? null);
}

export function createRecord(collection, values) {
  assertCollection(collection);
  const record = { id: values.id ?? createId(collection), ...clone(values) };
  if (state[collection].some((item) => item.id === record.id)) {
    throw new Error(`Duplicate mock ID in ${collection}: ${record.id}`);
  }
  state[collection].push(record);
  notify({ type: "created", collection, record });
  return clone(record);
}

export function updateRecord(collection, id, changes) {
  assertCollection(collection);
  const index = state[collection].findIndex((record) => record.id === id);
  if (index === -1) return null;
  state[collection][index] = { ...state[collection][index], ...clone(changes), id };
  notify({ type: "updated", collection, record: state[collection][index] });
  return clone(state[collection][index]);
}

export function deleteRecord(collection, id) {
  assertCollection(collection);
  const index = state[collection].findIndex((record) => record.id === id);
  if (index === -1) return false;
  const [record] = state[collection].splice(index, 1);
  notify({ type: "deleted", collection, record });
  return true;
}

export function subscribeMockStore(listener) {
  if (typeof listener !== "function") throw new TypeError("A mock-store listener must be a function.");
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function resetMockStore() {
  state = clone(seed);
  notify({ type: "reset", collection: null, record: null });
}

export const mockServices = Object.freeze({
  users: {
    list: (predicate) => listRecords("users", predicate),
    get: (id) => getRecord("users", id),
    current: getCurrentMockUser
  },
  friends: {
    list: () => {
      const userId = state.currentUserId;
      const ids = state.friendships.flatMap((item) => [item.user_low_id, item.user_high_id]).filter((id) => id !== userId);
      return clone(state.users.filter((user) => ids.includes(user.id)));
    },
    requests: () => listRecords("friendRequests", (item) => item.receiver_id === state.currentUserId || item.sender_id === state.currentUserId)
  },
  messages: {
    conversations: () => listRecords("conversations", (item) => item.participant_ids.includes(state.currentUserId)).sort((a, b) => b.updated_at.localeCompare(a.updated_at)),
    list: (conversationId) => listRecords("messages", (item) => item.conversation_id === conversationId).sort((a, b) => a.created_at.localeCompare(b.created_at)),
    send: (conversationId, content) => {
      const text = String(content ?? "").trim();
      if (!text) throw new TypeError("Message content cannot be empty.");
      const message = createRecord("messages", { conversation_id: conversationId, sender_id: state.currentUserId, content: text, created_at: new Date().toISOString(), edited_at: null, deleted_at: null, reactions: [] });
      const conversation = getRecord("conversations", conversationId);
      if (conversation) updateRecord("conversations", conversationId, { updated_at: message.created_at });
      return message;
    }
  },
  communities: {
    list: () => listRecords("communities", (item) => item.visibility === "public" || state.communityMembers.some((member) => member.community_id === item.id && member.user_id === state.currentUserId)),
    channels: (communityId) => listRecords("channels", (item) => item.community_id === communityId).sort((a, b) => a.position - b.position),
    members: (communityId) => {
      const ids = state.communityMembers.filter((member) => member.community_id === communityId).map((member) => member.user_id);
      return clone(state.users.filter((user) => ids.includes(user.id)));
    },
    messages: (channelId) => listRecords("channelMessages", (item) => item.channel_id === channelId).sort((a, b) => a.created_at.localeCompare(b.created_at))
  },
  notifications: {
    list: () => listRecords("notifications", (item) => item.user_id === state.currentUserId && !item.archived_at).sort((a, b) => b.created_at.localeCompare(a.created_at)),
    unreadCount: () => state.notifications.filter((item) => item.user_id === state.currentUserId && !item.read_at && !item.archived_at).length,
    markRead: (id) => updateRecord("notifications", id, { read_at: new Date().toISOString() }),
    markAllRead: () => {
      const now = new Date().toISOString();
      return state.notifications.filter((item) => item.user_id === state.currentUserId && !item.read_at && !item.archived_at).map((item) => updateRecord("notifications", item.id, { read_at: now }));
    }
  },
  settings: {
    current: () => clone(state.settings.find((item) => item.user_id === state.currentUserId) ?? null),
    update: (changes) => {
      const record = state.settings.find((item) => item.user_id === state.currentUserId);
      return record ? updateRecord("settings", record.id, changes) : createRecord("settings", { user_id: state.currentUserId, ...changes });
    }
  }
});

export const MOCK_COLLECTIONS = Object.freeze([...collectionNames]);
