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
    { id: "conversation_group", type: "group", name: "Orbit Explorers", created_by: "user_aevryn", participant_ids: ["user_aevryn", "user_nova", "user_kael"], updated_at: "2026-12-17T15:10:00.000Z", is_muted: false }
  ],
  messages: [
    { id: "message_nova_1", conversation_id: "conversation_nova", sender_id: "user_nova", content: "Hey! How is the project going?", created_at: "2026-12-18T09:15:00.000Z", edited_at: null, deleted_at: null, reactions: [] },
    { id: "message_nova_2", conversation_id: "conversation_nova", sender_id: "user_aevryn", content: "Making progress on the interface.", created_at: "2026-12-18T09:20:00.000Z", edited_at: null, deleted_at: null, reactions: [] },
    { id: "message_group_1", conversation_id: "conversation_group", sender_id: "user_kael", content: "Welcome to the group!", created_at: "2026-12-17T15:10:00.000Z", edited_at: null, deleted_at: null, reactions: [] }
  ],
  messageReactions: [],
  messageBookmarks: [],
  conversationPins: [],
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
  categories: [
    { id: "category_stargazers_community", community_id: "community_stargazers", name: "COMMUNITY", position: 0 },
    { id: "category_stargazers_discussions", community_id: "community_stargazers", name: "DISCUSSIONS", position: 1 },
    { id: "category_arcade_community", community_id: "community_arcade", name: "COMMUNITY", position: 0 },
    { id: "category_arcade_voice", community_id: "community_arcade", name: "VOICE", position: 1 }
  ],
  channels: [
    { id: "channel_stargazers_general", community_id: "community_stargazers", category_id: "category_stargazers_community", name: "general", channel_type: "text", category: "COMMUNITY", position: 0 },
    { id: "channel_stargazers_space", community_id: "community_stargazers", category_id: "category_stargazers_discussions", name: "deep-space", channel_type: "text", category: "DISCUSSIONS", position: 1 },
    { id: "channel_arcade_general", community_id: "community_arcade", category_id: "category_arcade_community", name: "general", channel_type: "text", category: "COMMUNITY", position: 0 },
    { id: "channel_arcade_voice", community_id: "community_arcade", category_id: "category_arcade_voice", name: "Lounge", channel_type: "voice", category: "VOICE", position: 1 }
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
  rolePermissions: [
    { id: "permission_member_read", role_id: "role_stargazers_member", permission_key: "view_channels", is_allowed: true },
    { id: "permission_member_send", role_id: "role_stargazers_member", permission_key: "send_messages", is_allowed: true },
    { id: "permission_mod_manage", role_id: "role_stargazers_moderator", permission_key: "manage_messages", is_allowed: true },
    { id: "permission_mod_roles", role_id: "role_stargazers_moderator", permission_key: "manage_roles", is_allowed: true }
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

export function setCurrentMockUser(userId) {
  if (!state.users.some((user) => user.id === userId)) {
    throw new Error("The selected mock user does not exist.");
  }
  state.currentUserId = userId;
  notify({ type: "session", collection: "users", record: getCurrentMockUser() });
  return getCurrentMockUser();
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
    current: getCurrentMockUser,
    updateProfile: (changes) => {
      const allowed = ["display_name", "username", "bio", "avatar_url"];
      const safeChanges = Object.fromEntries(Object.entries(changes).filter(([key]) => allowed.includes(key)));
      return updateRecord("users", state.currentUserId, safeChanges);
    }
  },
  friends: {
    list: () => {
      const userId = state.currentUserId;
      const ids = state.friendships
        .filter((item) => item.user_low_id === userId || item.user_high_id === userId)
        .map((item) => item.user_low_id === userId ? item.user_high_id : item.user_low_id);
      return clone(state.users.filter((user) => ids.includes(user.id)));
    },
    requests: () => listRecords("friendRequests", (item) => item.receiver_id === state.currentUserId || item.sender_id === state.currentUserId).sort((a, b) => b.created_at.localeCompare(a.created_at)),
    blocked: () => {
      const ids = state.blockedUsers.filter((item) => item.blocker_id === state.currentUserId).map((item) => item.blocked_id);
      return clone(state.users.filter((user) => ids.includes(user.id)));
    },
    isBlocked: (targetUserId) => state.blockedUsers.some((item) =>
      (item.blocker_id === state.currentUserId && item.blocked_id === targetUserId) ||
      (item.blocker_id === targetUserId && item.blocked_id === state.currentUserId)
    ),
    search: (query) => {
      const term = String(query ?? "").trim().toLowerCase();
      if (!term) return [];
      return clone(state.users.filter((user) => user.id !== state.currentUserId && (user.username.toLowerCase().includes(term) || user.display_name.toLowerCase().includes(term))).slice(0, 12));
    },
    send: (targetUserId) => {
      const userId = state.currentUserId;
      if (!targetUserId || targetUserId === userId) throw new Error("You cannot send a friend request to yourself.");
      if (!state.users.some((user) => user.id === targetUserId)) throw new Error("That user could not be found.");
      if (state.blockedUsers.some((item) => (item.blocker_id === userId && item.blocked_id === targetUserId) || (item.blocker_id === targetUserId && item.blocked_id === userId))) throw new Error("Friend requests are unavailable for this user.");
      if (state.friendships.some((item) => (item.user_low_id === userId && item.user_high_id === targetUserId) || (item.user_low_id === targetUserId && item.user_high_id === userId))) throw new Error("You are already friends.");
      const existing = state.friendRequests.find((item) => item.status === "pending" && ((item.sender_id === userId && item.receiver_id === targetUserId) || (item.sender_id === targetUserId && item.receiver_id === userId)));
      if (existing) throw new Error(existing.sender_id === userId ? "A friend request is already pending." : "This user has already sent you a request.");
      return createRecord("friendRequests", { sender_id: userId, receiver_id: targetUserId, status: "pending", created_at: new Date().toISOString() });
    },
    respond: (requestId, accept) => {
      const request = getRecord("friendRequests", requestId);
      if (!request || request.receiver_id !== state.currentUserId || request.status !== "pending") throw new Error("This friend request is no longer available.");
      if (accept) {
        const low = [request.sender_id, request.receiver_id].sort();
        const alreadyFriends = state.friendships.some((item) => item.user_low_id === low[0] && item.user_high_id === low[1]);
        if (!alreadyFriends) createRecord("friendships", { user_low_id: low[0], user_high_id: low[1], created_at: new Date().toISOString() });
      }
      deleteRecord("friendRequests", requestId);
      return { accepted: Boolean(accept) };
    },
    cancel: (requestId) => {
      const request = getRecord("friendRequests", requestId);
      if (!request || request.sender_id !== state.currentUserId || request.status !== "pending") throw new Error("This outgoing request is no longer available.");
      deleteRecord("friendRequests", requestId);
      return true;
    },
    remove: (targetUserId) => {
      const low = [state.currentUserId, targetUserId].sort();
      const friendship = state.friendships.find((item) => item.user_low_id === low[0] && item.user_high_id === low[1]);
      if (!friendship) throw new Error("This friendship no longer exists.");
      deleteRecord("friendships", friendship.id);
      return true;
    },
    block: (targetUserId) => {
      if (!state.users.some((user) => user.id === targetUserId) || targetUserId === state.currentUserId) throw new Error("That user cannot be blocked.");
      if (!state.blockedUsers.some((item) => item.blocker_id === state.currentUserId && item.blocked_id === targetUserId)) {
        createRecord("blockedUsers", { blocker_id: state.currentUserId, blocked_id: targetUserId, created_at: new Date().toISOString() });
      }
      const low = [state.currentUserId, targetUserId].sort();
      const friendship = state.friendships.find((item) => item.user_low_id === low[0] && item.user_high_id === low[1]);
      if (friendship) deleteRecord("friendships", friendship.id);
      state.friendRequests.filter((item) => (item.sender_id === state.currentUserId && item.receiver_id === targetUserId) || (item.sender_id === targetUserId && item.receiver_id === state.currentUserId)).forEach((item) => deleteRecord("friendRequests", item.id));
      return true;
    },
    unblock: (targetUserId) => {
      const blocked = state.blockedUsers.find((item) => item.blocker_id === state.currentUserId && item.blocked_id === targetUserId);
      if (!blocked) throw new Error("This user is not in your blocked list.");
      deleteRecord("blockedUsers", blocked.id);
      return true;
    }
  },
  messages: {
    conversations: () => listRecords("conversations", (item) => item.participant_ids.includes(state.currentUserId)).sort((a, b) => b.updated_at.localeCompare(a.updated_at)),
    list: (conversationId) => {
      const conversation = state.conversations.find((item) => item.id === conversationId);
      if (!conversation || !conversation.participant_ids.includes(state.currentUserId)) return [];
      return listRecords("messages", (item) => item.conversation_id === conversationId).sort((a, b) => a.created_at.localeCompare(b.created_at));
    },
    direct: (targetUserId) => {
      if (!state.users.some((user) => user.id === targetUserId) || targetUserId === state.currentUserId) throw new Error("That user is unavailable.");
      if (!mockServices.friends.list().some((user) => user.id === targetUserId)) throw new Error("You can only start a direct message with a friend.");
      if (mockServices.friends.isBlocked(targetUserId)) throw new Error("Direct messages are unavailable for this user.");
      const existing = state.conversations.find((item) => item.type === "direct" && item.participant_ids.includes(state.currentUserId) && item.participant_ids.includes(targetUserId));
      if (existing) return clone(existing);
      const now = new Date().toISOString();
      return createRecord("conversations", { type: "direct", name: null, created_by: state.currentUserId, participant_ids: [state.currentUserId, targetUserId], updated_at: now, is_muted: false });
    },
    createGroup: (name, memberIds) => {
      const title = String(name ?? "").trim();
      const ids = [...new Set((memberIds || []).filter((id) => id !== state.currentUserId))];
      if (!title || title.length > 80) throw new Error("Group name must be 1 to 80 characters.");
      if (!ids.length || ids.length > 19) throw new Error("Choose 1 to 19 friends for this group.");
      const friends = mockServices.friends.list().map((user) => user.id);
      if (ids.some((id) => !friends.includes(id))) throw new Error("Only your friends can be added to a group.");
      return createRecord("conversations", { type: "group", name: title, created_by: state.currentUserId, participant_ids: [state.currentUserId, ...ids], updated_at: new Date().toISOString(), is_muted: false });
    },
    addMembers: (conversationId, memberIds) => {
      const conversation = getRecord("conversations", conversationId);
      if (!conversation || conversation.type !== "group" || conversation.created_by !== state.currentUserId) throw new Error("Only the group creator can add members.");
      const additions = [...new Set((memberIds || []).filter((id) => !conversation.participant_ids.includes(id)))];
      const friends = mockServices.friends.list().map((user) => user.id);
      if (additions.some((id) => !friends.includes(id))) throw new Error("Only your friends can be added to a group.");
      if (conversation.participant_ids.length + additions.length > 20) throw new Error("A group can contain up to 20 members.");
      return updateRecord("conversations", conversationId, { participant_ids: [...conversation.participant_ids, ...additions] });
    },
    rename: (conversationId, name) => {
      const conversation = getRecord("conversations", conversationId);
      const title = String(name ?? "").trim();
      if (!conversation || conversation.type !== "group" || conversation.created_by !== state.currentUserId) throw new Error("Only the group creator can rename this group.");
      if (!title || title.length > 80) throw new Error("Group name must be 1 to 80 characters.");
      return updateRecord("conversations", conversationId, { name: title });
    },
    leave: (conversationId) => {
      const conversation = getRecord("conversations", conversationId);
      if (!conversation || conversation.type !== "group" || conversation.created_by === state.currentUserId) throw new Error("The group creator cannot leave this group.");
      return updateRecord("conversations", conversationId, { participant_ids: conversation.participant_ids.filter((id) => id !== state.currentUserId) });
    },
    toggleMute: (conversationId) => {
      const conversation = getRecord("conversations", conversationId);
      if (!conversation || !conversation.participant_ids.includes(state.currentUserId)) throw new Error("Conversation is unavailable.");
      return updateRecord("conversations", conversationId, { is_muted: !conversation.is_muted });
    },
    send: (conversationId, content, replyToId = null) => {
      const text = String(content ?? "").trim();
      if (!text) throw new TypeError("Message content cannot be empty.");
      const conversation = state.conversations.find((item) => item.id === conversationId);
      if (!conversation || !conversation.participant_ids.includes(state.currentUserId)) throw new Error("Conversation is unavailable.");
      const now = new Date().toISOString();
      const message = createRecord("messages", { conversation_id: conversationId, sender_id: state.currentUserId, content: text, reply_to_id: replyToId, created_at: now, edited_at: null, deleted_at: null, reactions: [] });
      updateRecord("conversations", conversationId, { updated_at: now });
      return message;
    },
    toggleReaction: (messageId, emoji) => {
      const message = getRecord("messages", messageId);
      if (!message || !mockServices.messages.list(message.conversation_id).some((item) => item.id === messageId)) throw new Error("Message is unavailable.");
      const existing = state.messageReactions.find((item) => item.message_id === messageId && item.user_id === state.currentUserId && item.emoji === emoji);
      if (existing) deleteRecord("messageReactions", existing.id);
      else createRecord("messageReactions", { message_id: messageId, user_id: state.currentUserId, emoji });
      return listRecords("messageReactions", (item) => item.message_id === messageId);
    },
    reactions: (messageIds) => listRecords("messageReactions", (item) => messageIds.includes(item.message_id)),
    toggleBookmark: (messageId, shouldSave) => {
      const message = getRecord("messages", messageId);
      if (!message || !mockServices.messages.list(message.conversation_id).some((item) => item.id === messageId)) throw new Error("Message is unavailable.");
      const existing = state.messageBookmarks.find((item) => item.message_id === messageId && item.user_id === state.currentUserId);
      if (shouldSave && !existing) createRecord("messageBookmarks", { message_id: messageId, user_id: state.currentUserId });
      if (!shouldSave && existing) deleteRecord("messageBookmarks", existing.id);
      return Boolean(shouldSave);
    },
    bookmarks: (messageIds) => listRecords("messageBookmarks", (item) => item.user_id === state.currentUserId && messageIds.includes(item.message_id)),
    togglePin: (messageId, shouldPin) => {
      const message = getRecord("messages", messageId);
      if (!message || !mockServices.messages.list(message.conversation_id).some((item) => item.id === messageId)) throw new Error("Message is unavailable.");
      const existing = state.conversationPins.find((item) => item.message_id === messageId && item.conversation_id === message.conversation_id);
      if (shouldPin && !existing) createRecord("conversationPins", { conversation_id: message.conversation_id, message_id: messageId, pinned_by: state.currentUserId });
      if (!shouldPin && existing) {
        if (existing.pinned_by !== state.currentUserId) throw new Error("Only the person who pinned this message can unpin it.");
        deleteRecord("conversationPins", existing.id);
      }
      return Boolean(shouldPin);
    },
    pins: (conversationId) => listRecords("conversationPins", (item) => item.conversation_id === conversationId),
    edit: (messageId, content) => {
      const message = getRecord("messages", messageId);
      const text = String(content ?? "").trim();
      if (!message || message.sender_id !== state.currentUserId || !mockServices.messages.list(message.conversation_id).some((item) => item.id === messageId)) throw new Error("You can only edit your own messages.");
      if (!text || text.length > 4000) throw new Error("A message must contain 1 to 4,000 characters.");
      return updateRecord("messages", messageId, { content: text, edited_at: new Date().toISOString() });
    },
    remove: (messageId) => {
      const message = getRecord("messages", messageId);
      if (!message || message.sender_id !== state.currentUserId || !mockServices.messages.list(message.conversation_id).some((item) => item.id === messageId)) throw new Error("You can only delete your own messages.");
      return updateRecord("messages", messageId, { content: "This message was deleted.", deleted_at: new Date().toISOString(), edited_at: null });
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
    list: () => listRecords("notifications", (item) => item.user_id === state.currentUserId && !item.archived_at)
      .sort((a,b) => new Date(b.created_at)-new Date(a.created_at)),
    unreadCount: () => state.notifications.filter((item) => item.user_id === state.currentUserId && !item.archived_at && !item.read_at).length,
    markRead: (id) => {
      const item = state.notifications.find((record) => record.id === id && record.user_id === state.currentUserId);
      return item ? updateRecord("notifications", id, { read_at: item.read_at || new Date().toISOString() }) : null;
    },
    markAllRead: () => {
      const now = new Date().toISOString();
      let count = 0;
      for (const item of state.notifications.filter((record) => record.user_id === state.currentUserId && !record.archived_at && !record.read_at)) {
        updateRecord("notifications", item.id, { read_at: now });
        count++;
      }
      return count;
    }
  },
  settings: {
    current: () => {
      const record = clone(state.settings.find((item) => item.user_id === state.currentUserId) ?? null);
      const defaults = {
        user_id: state.currentUserId, dm_enabled: true, friend_enabled: true,
        mention_enabled: true, reply_enabled: true, invite_enabled: true,
        call_enabled: true, event_enabled: true, announcement_enabled: true,
        quiet_hours_enabled: false, quiet_hours_start: "22:00:00",
        quiet_hours_end: "07:00:00", timezone: "UTC"
      };
      const base = record ? { ...defaults, ...record } : defaults;
      try {
        const saved = globalThis.sessionStorage?.getItem(`spacescord:mock-settings:${state.currentUserId}`);
        return saved ? { ...base, ...JSON.parse(saved) } : base;
      } catch { return base; }
    },
    update: (changes) => {
      const allowed = ["dm_enabled","friend_enabled","mention_enabled","reply_enabled","invite_enabled","call_enabled","event_enabled","announcement_enabled","quiet_hours_enabled","quiet_hours_start","quiet_hours_end","timezone"];
      const safe = Object.fromEntries(Object.entries(changes).filter(([key]) => allowed.includes(key)));
      const record = state.settings.find((item) => item.user_id === state.currentUserId);
      const updated = record ? updateRecord("settings", record.id, safe) : createRecord("settings", { user_id: state.currentUserId, ...safe });
      try {
        const current = mockServices.settings.current();
        globalThis.sessionStorage?.setItem(`spacescord:mock-settings:${state.currentUserId}`, JSON.stringify({ ...current, ...safe }));
      } catch { /* session storage may be unavailable */ }
      return updated;
    }
  }
});

export const MOCK_COLLECTIONS = Object.freeze([...collectionNames]);
