const state = {
  token: localStorage.getItem("tramplin_token") || sessionStorage.getItem("tramplin_token"),
  user: null,
  threads: [],
  filteredThreads: [],
  activeThread: null,
  messages: [],
  directory: [],
  directoryVisible: false,
  refreshTimer: null,
};

const nodes = {
  authGate: document.getElementById("authGate"),
  chatApp: document.getElementById("chatApp"),
  currentUserName: document.getElementById("currentUserName"),
  currentUserMeta: document.getElementById("currentUserMeta"),
  threadList: document.getElementById("threadList"),
  threadSearchInput: document.getElementById("threadSearchInput"),
  activeThreadTitle: document.getElementById("activeThreadTitle"),
  activeThreadMeta: document.getElementById("activeThreadMeta"),
  messageStream: document.getElementById("messageStream"),
  messageForm: document.getElementById("messageForm"),
  messageInput: document.getElementById("messageInput"),
  participantName: document.getElementById("participantName"),
  participantHeadline: document.getElementById("participantHeadline"),
  participantRole: document.getElementById("participantRole"),
  participantEmail: document.getElementById("participantEmail"),
  participantContext: document.getElementById("participantContext"),
  directoryPanel: document.getElementById("directoryPanel"),
  directoryList: document.getElementById("directoryList"),
  directorySearchInput: document.getElementById("directorySearchInput"),
  directoryTitle: document.getElementById("directoryTitle"),
  refreshButton: document.getElementById("refreshButton"),
  newChatButton: document.getElementById("newChatButton"),
  closeDirectoryButton: document.getElementById("closeDirectoryButton"),
  logoutButton: document.getElementById("logoutButton"),
};

const SHARE_MESSAGE_PREFIX = "[[TRAMPLIN_SHARE]]";

function showUnauthorized() {
  nodes.authGate.classList.remove("hidden");
  nodes.chatApp.classList.add("hidden");
}

function showChatApp() {
  nodes.authGate.classList.add("hidden");
  nodes.chatApp.classList.remove("hidden");
}

async function authorizedFetch(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${state.token}`,
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...(options.headers || {}),
    },
  });

  if (response.status === 204) {
    return null;
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(typeof data.detail === "string" ? data.detail : "Request failed.");
  }
  return data;
}

function getThreadListEndpoint() {
  return state.user.role === "employer" ? "/chat/threads/employer" : "/chat/threads";
}

function getMessageListEndpoint(threadId) {
  return state.user.role === "employer"
    ? `/chat/threads/employer/${threadId}/messages`
    : `/chat/threads/${threadId}/messages`;
}

function getSendMessageEndpoint(threadId) {
  return state.user.role === "employer"
    ? `/chat/threads/employer/${threadId}/messages`
    : `/chat/threads/${threadId}/messages`;
}

function getCreateThreadEndpoint() {
  return state.user.role === "employer" ? "/chat/threads/employer" : "/chat/threads";
}

function getDirectoryEndpoint(query = "") {
  const base = state.user.role === "employer" ? "/chat/directory/seekers" : "/chat/directory/employers";
  const params = new URLSearchParams();
  if (query.trim()) {
    params.set("search", query.trim());
  }
  return `${base}${params.toString() ? `?${params}` : ""}`;
}

function formatDate(value) {
  try {
    return new Intl.DateTimeFormat("ru-RU", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(value));
  } catch {
    return value;
  }
}

function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function parseSharedMessage(body) {
  const raw = String(body || "");
  if (!raw.startsWith(SHARE_MESSAGE_PREFIX)) {
    return null;
  }
  try {
    const payload = JSON.parse(raw.slice(SHARE_MESSAGE_PREFIX.length));
    if (!payload || typeof payload !== "object" || !payload.title) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

function getShareTypeLabel(type) {
  const labels = {
    vacancy: "Вакансия",
    internship: "Стажировка",
    mentorship: "Менторство",
  };
  return labels[type] || "Возможность";
}

function renderMessageBody(body) {
  const payload = parseSharedMessage(body);
  if (!payload) {
    return `<p>${escapeHtml(body)}</p>`;
  }

  const cardInner = `
    <div class="shared-opportunity-type">${escapeHtml(getShareTypeLabel(payload.type))}</div>
    <div class="shared-opportunity-title">${escapeHtml(payload.title)}</div>
    ${payload.company ? `<div class="shared-opportunity-meta">${escapeHtml(payload.company)}</div>` : ""}
    ${payload.location ? `<div class="shared-opportunity-meta">${escapeHtml(payload.location)}</div>` : ""}
    ${payload.url ? `<span class="shared-opportunity-link">Открыть карточку</span>` : ""}
  `;

  if (payload.url) {
    return `<a class="shared-opportunity-card" href="${escapeHtml(payload.url)}">${cardInner}</a>`;
  }

  return `
    <div class="shared-opportunity-card">
      ${cardInner}
    </div>
  `;
}

function renderThreads() {
  if (!state.filteredThreads.length) {
    nodes.threadList.innerHTML = `<div class="placeholder">Диалоги появятся здесь. Создайте первый чат.</div>`;
    return;
  }

  nodes.threadList.innerHTML = state.filteredThreads.map((thread) => {
    const isActive = state.activeThread?.id === thread.id;
    const preview = thread.last_message?.body || "Сообщений пока нет";
    return `
      <article class="thread-card ${isActive ? "active" : ""}" data-thread-id="${thread.id}">
        <div class="thread-card-top">
          <div><strong>${escapeHtml(thread.participant.display_name)}</strong></div>
          <div class="thread-meta">${formatDate(thread.updated_at)}</div>
        </div>
        <div class="thread-meta">${escapeHtml(thread.subject)}</div>
        <div class="thread-preview">${escapeHtml(preview.slice(0, 120))}</div>
      </article>
    `;
  }).join("");
}

function renderMessages() {
  if (!state.activeThread) {
    nodes.messageStream.innerHTML = `<div class="empty-state">Выберите существующий диалог слева или создайте новый.</div>`;
    return;
  }

  if (!state.messages.length) {
    nodes.messageStream.innerHTML = `<div class="empty-state">В этом диалоге пока нет сообщений.</div>`;
    return;
  }

  nodes.messageStream.innerHTML = state.messages.map((message) => `
    <div class="message-row ${message.is_own ? "own" : ""}">
      <article class="message-bubble">
        <strong>${escapeHtml(message.sender_display_name)}</strong>
        ${renderMessageBody(message.body)}
        <div class="message-meta">${formatDate(message.created_at)}</div>
      </article>
    </div>
  `).join("");

  nodes.messageStream.scrollTop = nodes.messageStream.scrollHeight;
}

function updateInspector() {
  if (!state.activeThread) {
    nodes.activeThreadTitle.textContent = "Выберите чат";
    nodes.activeThreadMeta.textContent = "Собеседник появится здесь";
    nodes.participantName.textContent = "Нет выбранного чата";
    nodes.participantHeadline.textContent = "Откройте существующий диалог или создайте новый.";
    nodes.participantRole.textContent = "-";
    nodes.participantEmail.textContent = "-";
    nodes.participantContext.textContent = "-";
    return;
  }

  const participant = state.activeThread.participant;
  nodes.activeThreadTitle.textContent = participant.display_name;
  nodes.activeThreadMeta.textContent = state.activeThread.subject;
  nodes.participantName.textContent = participant.display_name;
  nodes.participantHeadline.textContent = participant.headline;
  nodes.participantRole.textContent = participant.role === "employer" ? "Работодатель" : "Соискатель";
  nodes.participantEmail.textContent = participant.email;
  nodes.participantContext.textContent = state.activeThread.subject;
}

function applyThreadSearch() {
  const term = nodes.threadSearchInput.value.trim().toLowerCase();
  state.filteredThreads = state.threads.filter((thread) => {
    if (!term) {
      return true;
    }
    return [
      thread.participant.display_name,
      thread.participant.company_name || "",
      thread.participant.university || "",
      thread.subject,
      thread.last_message?.body || "",
    ].join(" ").toLowerCase().includes(term);
  });
  renderThreads();
}

async function loadThreads(preferredThreadId = null) {
  const data = await authorizedFetch(getThreadListEndpoint());
  state.threads = Array.isArray(data.items) ? data.items : [];
  state.filteredThreads = [...state.threads];

  if (preferredThreadId) {
    state.activeThread = state.threads.find((item) => item.id === preferredThreadId) || state.activeThread;
  } else if (state.activeThread) {
    state.activeThread = state.threads.find((item) => item.id === state.activeThread.id) || null;
  } else if (state.threads.length) {
    state.activeThread = state.threads[0];
  }

  applyThreadSearch();
  updateInspector();
  await loadMessages();
}

async function loadMessages() {
  if (!state.activeThread) {
    state.messages = [];
    renderMessages();
    return;
  }

  state.messages = await authorizedFetch(getMessageListEndpoint(state.activeThread.id));
  renderMessages();
  updateInspector();
}

async function loadDirectory(query = "") {
  const data = await authorizedFetch(getDirectoryEndpoint(query));
  state.directory = Array.isArray(data.items) ? data.items : [];
  renderDirectory();
}

function renderDirectory() {
  if (!state.directory.length) {
    nodes.directoryList.innerHTML = `<div class="placeholder">По этому запросу никого не найдено.</div>`;
    return;
  }

  nodes.directoryList.innerHTML = state.directory.map((item) => `
    <article class="directory-item">
      <div><strong>${escapeHtml(item.display_name)}</strong></div>
      <div class="thread-meta">${escapeHtml(item.company_name || item.university || item.email)}</div>
      <div class="thread-preview">${escapeHtml(item.headline)}</div>
      <button class="primary-button" type="button" data-start-chat="${item.user_id}">Начать чат</button>
    </article>
  `).join("");
}

function toggleDirectory(visible) {
  state.directoryVisible = visible;
  nodes.directoryPanel.classList.toggle("hidden", !visible);
}

async function createThread(participantUserId) {
  const promptText = window.prompt("Введите первое сообщение для нового диалога:");
  if (!promptText || !promptText.trim()) {
    return;
  }

  const thread = await authorizedFetch(getCreateThreadEndpoint(), {
    method: "POST",
    body: JSON.stringify({
      participant_user_id: participantUserId,
      opening_message: promptText.trim(),
    }),
  });

  toggleDirectory(false);
  await loadThreads(thread.id);
}

async function sendMessage(event) {
  event.preventDefault();
  if (!state.activeThread) {
    return;
  }

  const body = nodes.messageInput.value.trim();
  if (!body) {
    return;
  }

  await authorizedFetch(getSendMessageEndpoint(state.activeThread.id), {
    method: "POST",
    body: JSON.stringify({ body }),
  });

  nodes.messageInput.value = "";
  await loadThreads(state.activeThread.id);
}

async function bootstrap() {
  if (!state.token) {
    showUnauthorized();
    return;
  }

  try {
    state.user = await authorizedFetch("/me");
  } catch {
    localStorage.removeItem("tramplin_token");
    localStorage.removeItem("tramplin_user");
    sessionStorage.removeItem("tramplin_token");
    sessionStorage.removeItem("tramplin_user");
    showUnauthorized();
    return;
  }

  nodes.currentUserName.textContent = state.user.display_name;
  nodes.currentUserMeta.textContent = state.user.role === "employer" ? "Работодатель" : "Соискатель";
  nodes.directoryTitle.textContent = state.user.role === "employer" ? "Написать кандидату" : "Написать работодателю";

  showChatApp();
  await loadThreads();
  await loadDirectory();

  if (state.refreshTimer) {
    window.clearInterval(state.refreshTimer);
  }
  state.refreshTimer = window.setInterval(() => {
    loadThreads(state.activeThread?.id).catch(() => {});
  }, 15000);
}

nodes.threadSearchInput.addEventListener("input", applyThreadSearch);
nodes.messageForm.addEventListener("submit", (event) => {
  sendMessage(event).catch((error) => window.alert(error.message));
});
nodes.refreshButton.addEventListener("click", () => {
  loadThreads(state.activeThread?.id).catch((error) => window.alert(error.message));
});
nodes.newChatButton.addEventListener("click", () => {
  toggleDirectory(!state.directoryVisible);
});
nodes.closeDirectoryButton.addEventListener("click", () => {
  toggleDirectory(false);
});
nodes.directorySearchInput.addEventListener("input", () => {
  loadDirectory(nodes.directorySearchInput.value).catch(() => {});
});
nodes.logoutButton.addEventListener("click", () => {
  localStorage.removeItem("tramplin_token");
  localStorage.removeItem("tramplin_user");
  sessionStorage.removeItem("tramplin_token");
  sessionStorage.removeItem("tramplin_user");
  window.location.href = "index.html";
});
nodes.threadList.addEventListener("click", (event) => {
  const card = event.target.closest("[data-thread-id]");
  if (!card) {
    return;
  }
  const threadId = Number(card.dataset.threadId);
  state.activeThread = state.threads.find((item) => item.id === threadId) || null;
  renderThreads();
  loadMessages().catch((error) => window.alert(error.message));
});
nodes.directoryList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-start-chat]");
  if (!button) {
    return;
  }
  createThread(Number(button.dataset.startChat)).catch((error) => window.alert(error.message));
});

bootstrap();
