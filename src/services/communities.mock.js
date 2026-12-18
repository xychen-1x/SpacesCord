import { createRecord, deleteRecord, getSnapshot, mockServices, updateRecord } from "../data/mock/index.js";

const $ = (selector, root = document) => root.querySelector(selector);
const esc = (value = "") => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
const PERMISSIONS = [
  ["view_channels", "View channels", "See channels in this community."],
  ["send_messages", "Send messages", "Post messages in text channels."],
  ["manage_messages", "Manage messages", "Moderate messages."],
  ["manage_channels", "Manage channels", "Create and edit channels."],
  ["manage_roles", "Manage roles", "Create roles and assign them to members."],
  ["manage_community", "Manage community", "Edit community details."]
];
let activeUser = null;
let activeCommunityId = null;
let activeChannelId = null;
let activeTab = "joined";
let selectedRoleId = null;

const snapshot = () => getSnapshot();
const communityById = (id) => snapshot().communities.find((item) => item.id === id);
const communityMembers = (id) => snapshot().communityMembers.filter((item) => item.community_id === id);
const channelsFor = (id) => snapshot().channels.filter((item) => item.community_id === id).sort((a,b) => a.position-b.position);
const rolesFor = (id) => snapshot().roles.filter((item) => item.community_id === id).sort((a,b) => a.position-b.position);
const isOwner = (community = communityById(activeCommunityId)) => community?.owner_id === activeUser?.id;
const notify = (message, error = false) => {
  const node = $("#community-browser-feedback");
  if (node) { node.textContent = message; node.dataset.state = error ? "error" : "success"; }
};
const modalFeedback = (message, error = false) => {
  const node = $(".community-modal-feedback");
  if (node) { node.textContent = message; node.dataset.state = error ? "error" : "success"; }
};

export async function activateMockCommunitiesView(user) {
  activeUser = user;
  activeCommunityId = null;
  activeChannelId = null;
  activeTab = "joined";
  await renderList();
}

async function renderList() {
  const root = $("#community-list");
  if (!root) return;
  const data = snapshot();
  const joined = data.communityMembers.filter((item) => item.user_id === activeUser.id).map((item) => item.community_id);
  let items = activeTab === "joined"
    ? data.communities.filter((item) => joined.includes(item.id))
    : data.communities.filter((item) => item.visibility === "public" && !joined.includes(item.id));
  const query = ($("#community-search")?.value || "").trim().toLowerCase();
  if (query) items = items.filter((item) => item.name.toLowerCase().includes(query) || (item.description || "").toLowerCase().includes(query));
  document.querySelectorAll("[data-community-tab]").forEach((button) => {
    button.classList.toggle("active", button.dataset.communityTab === activeTab);
    button.setAttribute("aria-pressed", String(button.dataset.communityTab === activeTab));
  });
  root.innerHTML = items.length ? items.map((item) => {
    const count = communityMembers(item.id).length;
    return `<button type="button" class="community-list-item ${activeCommunityId === item.id ? "selected" : ""}" data-community-id="${esc(item.id)}">
      <span class="community-list-avatar">${esc(item.name.slice(0,1).toUpperCase())}</span>
      <span class="community-list-copy"><strong>${esc(item.name)}</strong><small>${activeTab === "discover" ? `${count} members · Public` : esc(item.description || "Community")}</small></span>
      ${activeTab === "discover" ? '<span class="community-list-join">+</span>' : ""}
    </button>`;
  }).join("") : `<div class="community-list-empty"><strong>${activeTab === "discover" ? "No communities found" : "No communities yet"}</strong><span>${activeTab === "discover" ? "Try another search or create a community." : "Join a public community or create your own."}</span></div>`;
}

function renderEmpty() {
  const detail = $("#community-detail");
  if (detail) detail.innerHTML = '<div class="community-welcome-empty"><span class="community-empty-mark">S</span><h2>Your communities, together.</h2><p>Select a community or discover a new one to get started.</p><button type="button" class="section-action" data-community-tab="discover">Explore communities</button></div>';
}

async function openCommunity(id) {
  const data = snapshot();
  const community = data.communities.find((item) => item.id === id);
  if (!community) return;
  const membership = data.communityMembers.some((item) => item.community_id === id && item.user_id === activeUser.id);
  if (!membership) return notify("Join this public community before opening it.", true);
  activeCommunityId = id;
  const channels = channelsFor(id);
  if (!channels.some((item) => item.id === activeChannelId)) activeChannelId = channels.find((item) => item.channel_type === "text")?.id || channels[0]?.id || null;
  await renderDetail();
  await renderList();
}

async function renderDetail() {
  const root = $("#community-detail");
  const community = communityById(activeCommunityId);
  if (!root || !community) return renderEmpty();
  const data = snapshot();
  const members = communityMembers(community.id);
  const profiles = new Map(data.users.map((item) => [item.id, item]));
  const channels = channelsFor(community.id);
  const categories = data.categories.filter((item) => item.community_id === community.id).sort((a,b) => a.position-b.position);
  const grouped = categories.map((category) => ({...category, channels: channels.filter((item) => item.category_id === category.id)}));
  const uncategorized = channels.filter((item) => !item.category_id);
  const owner = isOwner(community);
  const selectedChannel = channels.find((item) => item.id === activeChannelId);
  const memberMarkup = members.map((member) => {
    const profile = profiles.get(member.user_id) || {};
    const label = profile.display_name || profile.username || "Community member";
    const roles = data.memberRoles.filter((item) => item.community_id === community.id && item.user_id === member.user_id).map((item) => data.roles.find((role) => role.id === item.role_id)?.name).filter(Boolean);
    return `<div class="community-member-row"><span class="community-member-avatar">${esc(label.slice(0,1).toUpperCase())}</span><span><strong>${esc(label)}</strong><small>${member.user_id === community.owner_id ? "Owner" : esc(roles.join(", ") || "Member")}</small></span>${owner && member.user_id !== community.owner_id ? `<button type="button" class="community-member-role-button" data-community-action="member-roles" data-member-id="${esc(member.user_id)}">Roles</button>` : ""}</div>`;
  }).join("");
  const channelButton = (channel) => `<button type="button" class="community-channel-item ${channel.id === activeChannelId ? "selected" : ""}" data-channel-id="${esc(channel.id)}"><span>${channel.channel_type === "voice" ? "◖" : "#"} </span>${esc(channel.name)}</button>`;
  root.innerHTML = `
    <header class="community-detail-header"><div class="community-detail-identity"><span class="community-detail-avatar">${esc(community.name.slice(0,1).toUpperCase())}</span><div><h2>${esc(community.name)}</h2><p>${esc(community.description || "A place for your community.")}</p></div></div>
    <div class="community-header-actions">${owner ? '<button type="button" class="community-secondary-button" data-community-action="settings">Settings</button>' : '<button type="button" class="community-secondary-button danger" data-community-action="leave">Leave</button>'}</div></header>
    <div class="community-detail-body">
      <aside class="community-channel-sidebar"><div class="community-channel-tools"><span>CHANNELS</span>${owner ? '<button type="button" data-community-action="add-category" aria-label="Add category">+</button><button type="button" data-community-action="add-channel" aria-label="Add channel">＋</button>' : ""}</div>
      <div class="community-channel-list">${grouped.map((category) => `<section class="community-channel-group"><div class="community-channel-category"><span>${esc(category.name)}</span>${owner ? `<button type="button" data-community-action="rename-category" data-category-id="${esc(category.id)}">···</button>` : ""}</div>${category.channels.map(channelButton).join("")}</section>`).join("")}${uncategorized.map(channelButton).join("")}${!channels.length ? '<p class="community-channel-empty">No channels yet.</p>' : ""}</div></aside>
      <section class="community-channel-content" id="community-channel-content">${selectedChannel ? renderChannelMarkup(selectedChannel, data) : '<div class="community-channel-placeholder"><h3>Choose a channel</h3><p>Select a channel to open its conversation.</p></div>'}</section>
      <aside class="community-member-sidebar"><div class="community-member-heading">MEMBERS <span>${members.length}</span></div>${memberMarkup}${owner ? '<button type="button" class="community-manage-roles" data-community-action="roles">Manage roles</button>' : ""}</aside>
    </div>`;
}

function renderChannelMarkup(channel, data = snapshot()) {
  if (!["text","announcement"].includes(channel.channel_type)) return `<div class="community-channel-placeholder"><h3>${channel.channel_type === "voice" ? "Voice channel" : esc(channel.channel_type)}</h3><p>This channel is part of the community layout. Its live experience will be implemented in a later feature batch.</p></div>`;
  const messages = data.channelMessages.filter((item) => item.channel_id === channel.id).sort((a,b) => a.created_at.localeCompare(b.created_at));
  const profiles = new Map(data.users.map((item) => [item.id,item]));
  const rows = messages.map((message) => {
    const user = profiles.get(message.sender_id) || {};
    const name = user.display_name || user.username || "Community member";
    return `<article class="community-message"><span class="community-message-avatar">${esc(name.slice(0,1).toUpperCase())}</span><div class="community-message-copy"><div class="community-message-meta"><strong>${esc(name)}</strong><time>${esc(new Date(message.created_at).toLocaleString())}</time></div><p>${esc(message.content)}</p></div>${message.sender_id === activeUser.id ? `<button type="button" data-community-action="delete-message" data-message-id="${esc(message.id)}" aria-label="Delete message">×</button>` : ""}</article>`;
  }).join("");
  const community = communityById(activeCommunityId);
  return `<header class="community-channel-header"><div><h3><span>#</span> ${esc(channel.name)}</h3><p>${esc(channel.description || "Community conversation")}</p></div>${isOwner(community) ? '<button type="button" class="community-secondary-button" data-community-action="channel-settings">Channel settings</button>' : ""}</header>
    <div class="community-message-list" id="community-message-list">${rows || '<div class="community-channel-placeholder"><h3>Start the conversation</h3><p>Be the first to send a message in this channel.</p></div>'}</div>
    <form id="community-message-form" class="community-message-form"><label class="sr-only" for="community-message-input">Message #${esc(channel.name)}</label><textarea id="community-message-input" maxlength="4000" rows="1" placeholder="Message #${esc(channel.name)}" required></textarea><button type="submit" aria-label="Send message">Send</button></form>`;
}

function showModal(title, body) {
  const root = $("#community-modal-root");
  if (!root) return;
  root.innerHTML = `<div class="community-modal-backdrop" data-modal-dismiss><section class="community-modal" role="dialog" aria-modal="true" aria-labelledby="community-modal-title"><header><h2 id="community-modal-title">${esc(title)}</h2><button type="button" data-modal-dismiss aria-label="Close">×</button></header>${body}</section></div>`;
  $("#community-modal-root input")?.focus();
}

function createCommunityModal() {
  showModal("Create a community", '<form id="community-create-form" class="community-form"><label>Community name<input name="name" minlength="2" maxlength="80" required placeholder="e.g. Space Explorers"></label><label>Description<textarea name="description" maxlength="1000" rows="3"></textarea></label><label>Visibility<select name="visibility"><option value="public">Public — discoverable</option><option value="invite_only">Invite only</option><option value="private">Private</option></select></label><p class="community-form-note">A category and #general channel will be created automatically.</p><p class="community-modal-feedback" role="status"></p><button class="primary-button" type="submit">Create community</button></form>');
}
function channelModal() {
  const categories = snapshot().categories.filter((item) => item.community_id === activeCommunityId);
  showModal("Create a channel", `<form id="community-channel-create-form" class="community-form"><label>Channel name<input name="name" maxlength="80" required placeholder="new-channel"></label><label>Description<textarea name="description" maxlength="500" rows="2"></textarea></label><label>Category<select name="category_id"><option value="">No category</option>${categories.map((item) => `<option value="${esc(item.id)}">${esc(item.name)}</option>`).join("")}</select></label><label>Channel type<select name="channel_type"><option value="text">Text</option><option value="announcement">Announcement</option><option value="voice">Voice</option><option value="forum">Forum</option></select></label><p class="community-modal-feedback" role="status"></p><button class="primary-button" type="submit">Create channel</button></form>`);
}
function categoryModal(category = null) {
  showModal(category ? "Rename category" : "Create category", `<form id="community-category-form" class="community-form"><input type="hidden" name="id" value="${esc(category?.id || "")}"><label>Category name<input name="name" maxlength="60" required value="${esc(category?.name || "")}"></label><p class="community-modal-feedback" role="status"></p><button class="primary-button" type="submit">Save category</button></form>`);
}
function rolesModal() {
  const data = snapshot();
  const roles = rolesFor(activeCommunityId);
  const selected = roles.find((item) => item.id === selectedRoleId) || roles[0];
  selectedRoleId = selected?.id || null;
  const enabled = new Set(data.rolePermissions.filter((item) => item.role_id === selectedRoleId && item.is_allowed).map((item) => item.permission_key));
  showModal("Community roles & permissions", `<div class="community-role-list">${roles.map((role) => `<button type="button" class="community-role-row ${role.id === selectedRoleId ? "active" : ""}" data-role-id="${esc(role.id)}"><span style="--role-color:${esc(role.color)}"></span><strong>${esc(role.name)}</strong><small>${role.is_default ? "Default role" : "Custom role"}</small></button>`).join("")}</div>${selected ? `<section class="community-permission-editor"><h3>${esc(selected.name)} permissions</h3>${PERMISSIONS.map(([key,label,description]) => `<label class="community-permission-row"><span><strong>${label}</strong><small>${description}</small></span><input type="checkbox" data-role-permission="${key}" ${enabled.has(key) ? "checked" : ""}></label>`).join("")}</section>` : ""}${selected && !selected.is_default ? `<form id="community-role-edit-form" class="community-form"><h3>Edit selected role</h3><label>Role name<input name="name" maxlength="40" required value="${esc(selected.name)}"></label><label>Role color<input name="color" type="color" value="${esc(selected.color || "#5865F2")}"></label><button class="primary-button" type="submit">Save role</button></form>` : ""}<form id="community-role-form" class="community-form"><label>New role name<input name="name" maxlength="40" required placeholder="e.g. Moderator"></label><label>Role color<input name="color" type="color" value="#5865F2"></label><p class="community-modal-feedback" role="status"></p><button class="primary-button" type="submit">Create role</button></form>`);
}
function memberRolesModal(userId) {
  const data = snapshot();
  const assigned = new Set(data.memberRoles.filter((item) => item.community_id === activeCommunityId && item.user_id === userId).map((item) => item.role_id));
  showModal("Member roles", `<form id="community-member-roles-form" class="community-form"><input type="hidden" name="user_id" value="${esc(userId)}">${rolesFor(activeCommunityId).map((role) => `<label class="community-permission-row"><span><strong>${esc(role.name)}</strong><small>${role.is_default ? "Default role" : "Custom role"}</small></span><input type="checkbox" name="role_ids" value="${esc(role.id)}" ${assigned.has(role.id) ? "checked" : ""} ${role.is_default ? "disabled" : ""}></label>`).join("")}<p class="community-form-note">The default Member role is always assigned.</p><p class="community-modal-feedback" role="status"></p><button class="primary-button" type="submit">Save member roles</button></form>`);
}
function communitySettingsModal() {
  const community = communityById(activeCommunityId);
  showModal("Community settings", `<form id="community-settings-form" class="community-form"><label>Community name<input name="name" minlength="2" maxlength="80" required value="${esc(community.name)}"></label><label>Description<textarea name="description" maxlength="1000" rows="3">${esc(community.description || "")}</textarea></label><label>Visibility<select name="visibility">${["public","invite_only","private"].map((value) => `<option value="${value}" ${community.visibility === value ? "selected" : ""}>${value.replace("_"," ")}</option>`).join("")}</select></label><p class="community-modal-feedback" role="status"></p><button class="primary-button" type="submit">Save changes</button></form>`);
}

function handleClick(event) {
  if (!document.querySelector(".community-app") || !activeUser?.isMockUser) return;
  const target = event.target;
  const tab = target.closest("[data-community-tab]");
  const action = target.closest("[data-community-action]");
  const communityButton = target.closest("[data-community-id]");
  const channelButton = target.closest("[data-channel-id]");
  const roleButton = target.closest("[data-role-id]");
  if (!tab && !action && !communityButton && !channelButton && !roleButton && !target.closest("[data-modal-dismiss]")) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  if (target.closest("[data-modal-dismiss]")) { $("#community-modal-root").innerHTML = ""; return; }
  if (tab) { activeTab = tab.dataset.communityTab; renderList(); return; }
  if (roleButton) { selectedRoleId = roleButton.dataset.roleId; rolesModal(); return; }
  if (communityButton) {
    const id = communityButton.dataset.communityId;
    if (activeTab === "discover") {
      const community = communityById(id);
      if (community?.visibility !== "public") return;
      createRecord("communityMembers", { community_id: id, user_id: activeUser.id, joined_at: new Date().toISOString() });
      const defaultRole = rolesFor(id).find((role) => role.is_default);
      if (defaultRole) createRecord("memberRoles", { community_id: id, user_id: activeUser.id, role_id: defaultRole.id });
      activeTab = "joined";
    }
    openCommunity(id); return;
  }
  if (channelButton) { activeChannelId = channelButton.dataset.channelId; renderDetail(); return; }
  if (action) {
    const key = action.dataset.communityAction;
    if (key === "create") createCommunityModal();
    else if (key === "add-channel" && isOwner()) channelModal();
    else if (key === "add-category" && isOwner()) categoryModal();
    else if (key === "rename-category" && isOwner()) categoryModal(snapshot().categories.find((item) => item.id === action.dataset.categoryId));
    else if (key === "roles" && isOwner()) rolesModal();
    else if (key === "member-roles" && isOwner()) memberRolesModal(action.dataset.memberId);
    else if (key === "settings" && isOwner()) communitySettingsModal();
    else if (key === "leave" && confirm("Leave this community?")) {
      const membership = communityMembers(activeCommunityId).find((item) => item.user_id === activeUser.id);
      if (membership) deleteRecord("communityMembers", membership.id);
      snapshot().memberRoles.filter((item) => item.community_id === activeCommunityId && item.user_id === activeUser.id).forEach((item) => deleteRecord("memberRoles", item.id));
      activeCommunityId = null; activeChannelId = null; renderEmpty(); renderList();
    } else if (key === "delete-message") {
      deleteRecord("channelMessages", action.dataset.messageId); renderDetail();
    } else if (key === "channel-settings") {
      notify("Channel editing is not included in this mock batch.", true);
    }
  }
}

function handleSubmit(event) {
  if (!document.querySelector(".community-app") || !activeUser?.isMockUser) return;
  const form = event.target;
  const id = form.id;
  const supported = ["community-create-form","community-channel-create-form","community-category-form","community-role-form","community-role-edit-form","community-member-roles-form","community-settings-form","community-message-form","community-join-form"];
  if (!supported.includes(id)) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  const values = new FormData(form);
  try {
    if (id === "community-join-form") {\n      notify("Invite-link redemption is not available in local preview mode.", true);\n      return;\n    }\n    if (id === "community-create-form") {
      const name = String(values.get("name") || "").trim();
      if (name.length < 2) throw new Error("Community name must contain at least 2 characters.");
      const community = createRecord("communities", { name, description: String(values.get("description") || "").trim(), owner_id: activeUser.id, visibility: values.get("visibility"), created_at: new Date().toISOString() });
      createRecord("communityMembers", { community_id: community.id, user_id: activeUser.id, joined_at: new Date().toISOString() });
      const role = createRecord("roles", { community_id: community.id, name: "Member", color: "#949BA4", position: 0, is_default: true, is_managed: true });
      createRecord("memberRoles", { community_id: community.id, user_id: activeUser.id, role_id: role.id });
      const category = createRecord("categories", { community_id: community.id, name: "COMMUNITY", position: 0 });
      const channel = createRecord("channels", { community_id: community.id, category_id: category.id, name: "general", description: "The community's general conversation.", channel_type: "text", position: 0 });
      $("#community-modal-root").innerHTML = ""; activeTab = "joined"; activeChannelId = channel.id; openCommunity(community.id); renderList(); return;
    }
    if (id === "community-channel-create-form") {
      if (!isOwner()) throw new Error("Only the community owner can create channels.");
      const name = String(values.get("name") || "").trim().toLowerCase().replace(/\s+/g,"-");
      if (!name) throw new Error("Channel name is required.");
      const channel = createRecord("channels", { community_id: activeCommunityId, category_id: values.get("category_id") || null, name, description: String(values.get("description") || "").trim(), channel_type: values.get("channel_type"), position: channelsFor(activeCommunityId).length });
      $("#community-modal-root").innerHTML = ""; activeChannelId = channel.id; renderDetail(); return;
    }
    if (id === "community-category-form") {
      if (!isOwner()) throw new Error("Only the community owner can manage categories.");
      const categoryId = values.get("id");
      const name = String(values.get("name") || "").trim();
      if (!name) throw new Error("Category name is required.");
      if (categoryId) updateRecord("categories", categoryId, { name });
      else createRecord("categories", { community_id: activeCommunityId, name, position: snapshot().categories.filter((item) => item.community_id === activeCommunityId).length });
      $("#community-modal-root").innerHTML = ""; renderDetail(); return;
    }
    if (id === "community-role-edit-form") {
      if (!isOwner()) throw new Error("Only the community owner can edit roles.");
      const role = rolesFor(activeCommunityId).find((item) => item.id === selectedRoleId);
      if (!role || role.is_default || role.is_managed) throw new Error("This role cannot be edited.");
      const name = String(values.get("name") || "").trim();
      if (!name) throw new Error("Role name is required.");
      updateRecord("roles", role.id, { name, color: values.get("color") });
      rolesModal(); return;
    }\n    if (id === "community-role-form") {
      if (!isOwner()) throw new Error("Only the community owner can manage roles.");
      const name = String(values.get("name") || "").trim();
      if (!name) throw new Error("Role name is required.");
      createRecord("roles", { community_id: activeCommunityId, name, color: values.get("color"), position: rolesFor(activeCommunityId).length, is_default: false, is_managed: false });
      rolesModal(); return;
    }
    if (id === "community-member-roles-form") {
      if (!isOwner()) throw new Error("Only the community owner can assign roles.");
      const userId = values.get("user_id");
      const selected = new Set(values.getAll("role_ids"));
      const current = snapshot().memberRoles.filter((item) => item.community_id === activeCommunityId && item.user_id === userId);
      current.forEach((item) => { if (!selected.has(item.role_id) && !rolesFor(activeCommunityId).find((role) => role.id === item.role_id)?.is_default) deleteRecord("memberRoles", item.id); });
      selected.forEach((roleId) => { if (!current.some((item) => item.role_id === roleId)) createRecord("memberRoles", { community_id: activeCommunityId, user_id: userId, role_id: roleId }); });
      $("#community-modal-root").innerHTML = ""; renderDetail(); return;
    }
    if (id === "community-settings-form") {
      if (!isOwner()) throw new Error("Only the community owner can edit settings.");
      updateRecord("communities", activeCommunityId, { name: String(values.get("name") || "").trim(), description: String(values.get("description") || "").trim(), visibility: values.get("visibility") });
      $("#community-modal-root").innerHTML = ""; renderDetail(); renderList(); return;
    }
    if (id === "community-message-form") {
      const content = String(values.get("content") || $("#community-message-input")?.value || "").trim();
      if (!content) throw new Error("Write a message first.");
      createRecord("channelMessages", { channel_id: activeChannelId, sender_id: activeUser.id, content, created_at: new Date().toISOString() });
      renderDetail(); return;
    }
  } catch (error) { modalFeedback(error.message || "Could not complete that action.", true); }
}

document.addEventListener("click", handleClick);
document.addEventListener("submit", handleSubmit);
document.addEventListener("input", (event) => {
  if (event.target.id === "community-search" && activeUser?.isMockUser && document.querySelector(".community-app")) { event.stopImmediatePropagation(); renderList(); }
});
document.addEventListener("change", (event) => {
  if (!activeUser?.isMockUser || !document.querySelector(".community-app")) return;
  const input = event.target;
  if (input.matches("[data-role-permission]")) event.stopImmediatePropagation();
  if (input.matches("[data-role-permission]") && isOwner() && selectedRoleId) {
    const permissionKey = input.dataset.rolePermission;
    const existing = snapshot().rolePermissions.find((item) => item.role_id === selectedRoleId && item.permission_key === permissionKey);
    if (input.checked && !existing) createRecord("rolePermissions", { role_id: selectedRoleId, permission_key: permissionKey, is_allowed: true });
    else if (!input.checked && existing) deleteRecord("rolePermissions", existing.id);
    modalFeedback("Mock role permission updated.");
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && activeUser?.isMockUser && $("#community-modal-root")?.innerHTML) $("#community-modal-root").innerHTML = "";
});
