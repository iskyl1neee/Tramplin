function switchProfileTab(tabId) {
  applyActiveMenuByTab(tabId);

  document.querySelectorAll('.profile-content > .tab-pane').forEach((tab) => {
    tab.classList.remove('active');
  });

  document.getElementById(`${tabId}Tab`)?.classList.add('active');
  if (tabId === 'favorites') {
    switchFavoritesTab('vacancies');
  }
}

function applyActiveMenuByTab(tabId) {
  const allMenuItems = Array.from(document.querySelectorAll('.profile-menu-item'));
  allMenuItems.forEach((item) => item.classList.remove('active'));

  if (window.event?.currentTarget) {
    window.event.currentTarget.classList.add('active');
    return;
  }

  const matched = allMenuItems.find((item) => {
    const handler = item.getAttribute('onclick') || '';
    return handler.includes(`'${tabId}'`);
  });

  matched?.classList.add('active');
}

function switchFavoritesTab(tab) {
  const tabs = document.querySelectorAll('#favoritesTab .profile-tab');
  const panes = document.querySelectorAll('#favoritesVacancies, #favoritesEvents');

  tabs.forEach((item) => item.classList.remove('active'));
  panes.forEach((item) => item.classList.remove('active'));

  if (tab === 'vacancies') {
    tabs[0]?.classList.add('active');
    document.getElementById('favoritesVacancies')?.classList.add('active');
  } else {
    tabs[1]?.classList.add('active');
    document.getElementById('favoritesEvents')?.classList.add('active');
  }
}

let editMode = false;
let currentUser = null;
const FORBIDDEN_DEMO_COMPANIES = new Set(['Яндекс', 'VK', 'Ozon', 'Wildberries', 'SberTech', 'Авито', 'Тинькофф', 'Avito']);
const MAX_PROJECTS = 5;

function enableEditMode(section) {
  const inputs = document.querySelectorAll(`#${section}Tab .form-input, #${section}Tab .form-textarea`);
  const editBtn = document.querySelector(`#${section}Tab .edit-btn`);

  if (!editMode) {
    inputs.forEach((input) => {
      input.disabled = false;
    });
    if (editBtn) {
      editBtn.innerHTML = '<i data-lucide="check"></i> Сохранить';
    }
    editMode = true;
  } else {
    inputs.forEach((input) => {
      input.disabled = true;
    });
    if (editBtn) {
      editBtn.innerHTML = '<i data-lucide="pencil"></i> Редактировать';
    }
    editMode = false;
    saveChanges(section);
  }

  window.lucide?.createIcons();
}

async function saveChanges(section) {
  if (!currentUser || (section !== 'profile' && section !== 'resume')) {
    return;
  }

  try {
    if (currentUser.role === 'seeker') {
      await authorizedJson('/seeker/profile', 'PUT', buildSeekerProfilePayload());
    } else if (currentUser.role === 'employer') {
      await authorizedJson('/employer/profile', 'PUT', buildEmployerProfilePayload());
    }

    saveLocalProfileDraft();
    alert('Изменения сохранены.');
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Не удалось сохранить изменения.';
    alert(message);
  }
}

function hideUnusedProfileSections() {
  document.querySelectorAll('.profile-menu-item').forEach((item) => {
    const handler = item.getAttribute('onclick') || '';
    if (handler.includes("'contacts'")) {
      item.style.display = 'none';
    }
  });

  const contactsTab = document.getElementById('contactsTab');
  if (contactsTab) {
    contactsTab.style.display = 'none';
  }
}

function applySeekerLayout() {
  ['phone', 'telegram', 'github', 'city', 'experience', 'headline'].forEach((id) => {
    const group = document.getElementById(id)?.closest('.form-group');
    if (group) {
      group.style.display = '';
    }
  });
  const locationTypeGroup = document.getElementById('locationType')?.closest('.form-group');
  if (locationTypeGroup) {
    locationTypeGroup.style.display = 'none';
  }

  const headlineSection = document.getElementById('headline')?.closest('.form-section');
  if (headlineSection) {
    headlineSection.style.display = '';
  }

  const resumeSections = document.querySelectorAll('#resumeTab .form-section');
  resumeSections.forEach((section) => {
    section.style.display = '';
  });
}

function applyEmployerMinimalLayout() {
  ['phone', 'telegram'].forEach((id) => {
    const group = document.getElementById(id)?.closest('.form-group');
    if (group) {
      group.style.display = '';
    }
  });

  ['github', 'city', 'locationType', 'experience'].forEach((id) => {
    const group = document.getElementById(id)?.closest('.form-group');
    if (group) {
      group.style.display = 'none';
    }
  });

  const headlineSection = document.getElementById('headline')?.closest('.form-section');
  if (headlineSection) {
    headlineSection.style.display = 'none';
  }

  const resumeSections = document.querySelectorAll('#resumeTab .form-section');
  resumeSections.forEach((section) => {
    section.style.display = 'none';
  });

  const resumeHeader = document.querySelector('#resumeTab .content-header h2');
  if (resumeHeader) {
    resumeHeader.textContent = 'Разместить вакансию';
  }

  const resumeEditButton = document.querySelector('#resumeTab .content-header .edit-btn');
  if (resumeEditButton) {
    resumeEditButton.style.display = 'none';
  }

  const resumeTab = document.getElementById('resumeTab');
  if (resumeTab && !document.getElementById('employerPostJobPanel')) {
    const panel = document.createElement('div');
    panel.id = 'employerPostJobPanel';
    panel.className = 'form-section';
    panel.innerHTML = `
      <h3><i data-lucide="briefcase"></i> Разместить вакансию</h3>
      <p style="margin: 10px 0 18px; color: #A5B4FC; line-height: 1.6;">
        Перейдите в форму публикации и добавьте новую вакансию или стажировку.
      </p>
      <button class="edit-btn" type="button" onclick="window.location.href='vacansia.html'">
        <i data-lucide="plus-circle"></i>
        Перейти к размещению
      </button>
      <div id="employerOpportunityList" style="margin-top: 24px;"></div>
    `;
    resumeTab.appendChild(panel);
  }
}

function addSkill() {
  const newSkill = prompt('Введите название навыка:');
  if (!newSkill) {
    return;
  }

  const skillsContainer = document.getElementById('skills');
  const addTag = skillsContainer?.querySelector('.add-tag');
  if (!skillsContainer || !addTag) {
    return;
  }

  const newTag = document.createElement('span');
  newTag.className = 'tag';
  newTag.innerHTML = `${newSkill} <i data-lucide="x" onclick="this.parentElement.remove()"></i>`;
  skillsContainer.insertBefore(newTag, addTag);
  saveLocalProfileDraft();

  window.lucide?.createIcons();
}

function addRepo() {
  const newRepo = prompt('Введите ссылку на репозиторий:');
  if (!newRepo) {
    return;
  }

  const reposContainer = document.getElementById('repos');
  const addTag = reposContainer?.querySelector('.add-tag');
  if (!reposContainer || !addTag) {
    return;
  }

  const newTag = document.createElement('span');
  newTag.className = 'tag';
  newTag.innerHTML = `${newRepo} <i data-lucide="x" onclick="this.parentElement.remove()"></i>`;
  reposContainer.insertBefore(newTag, addTag);
  saveLocalProfileDraft();

  window.lucide?.createIcons();
}

function showAddContact() {
  alert('Добавление контактов появится в следующем обновлении.');
}

function togglePrivacy(element) {
  element.classList.toggle('active');
}

function saveSettings() {
  alert('Настройки сохранены.');
}

function getStoredToken() {
  return localStorage.getItem('tramplin_token') || sessionStorage.getItem('tramplin_token');
}

function clearStoredSession() {
  localStorage.removeItem('tramplin_token');
  localStorage.removeItem('tramplin_user');
  sessionStorage.removeItem('tramplin_token');
  sessionStorage.removeItem('tramplin_user');
}

async function authorizedGet(url) {
  const token = getStoredToken();
  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = typeof data.detail === 'string' ? data.detail : 'Не удалось загрузить данные профиля.';
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  return data;
}

async function authorizedJson(url, method, payload) {
  const token = getStoredToken();
  const response = await fetch(url, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = typeof data.detail === 'string' ? data.detail : 'Не удалось сохранить изменения профиля.';
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  return data;
}

function splitDisplayName(displayName) {
  const parts = (displayName || '').trim().split(/\s+/).filter(Boolean);
  return {
    firstName: parts[0] || '',
    lastName: parts[1] || '',
    middleName: parts.slice(2).join(' '),
  };
}

function setInputValue(id, value) {
  const field = document.getElementById(id);
  if (field) {
    field.value = value || '';
  }
}

function setTextValue(id, value) {
  const node = document.getElementById(id);
  if (node) {
    node.textContent = value || '';
  }
}

function setFormLabel(inputId, text) {
  const field = document.getElementById(inputId);
  const label = field?.closest('.form-group')?.querySelector('.form-label');
  if (label) {
    label.textContent = text;
  }
}

function setSectionHeading(inputId, text) {
  const section = document.getElementById(inputId)?.closest('.form-section');
  const heading = section?.querySelector('h3');
  if (heading) {
    const icon = heading.querySelector('[data-lucide]');
    heading.textContent = text;
    if (icon) {
      heading.prepend(icon, ' ');
    }
  }
}

function setStat(index, label, value) {
  const items = document.querySelectorAll('.stat-item');
  const item = items[index];
  if (!item) {
    return;
  }

  const statValue = item.querySelector('.stat-value');
  const statLabel = item.querySelector('.stat-label');
  if (statValue) {
    statValue.textContent = String(value ?? 0);
  }
  if (statLabel) {
    statLabel.textContent = label;
  }
}

function setAvatar(initials) {
  setTextValue('avatarInitials', initials);

  const topAvatar = document.querySelector('.user-avatar');
  if (topAvatar) {
    topAvatar.textContent = initials;
  }
}

function setRoleText(value) {
  const role = document.querySelector('.profile-role');
  if (role) {
    role.textContent = value;
  }
}

function setMenuItemLabel(item, label) {
  if (!item) {
    return;
  }

  const iconMarkup = item.querySelector('i, svg')?.outerHTML || '';
  item.innerHTML = `${iconMarkup} ${label}`;
}

function findMenuItemByTab(tabId) {
  return Array.from(document.querySelectorAll('.profile-menu-item')).find((item) => {
    const handler = item.getAttribute('onclick') || '';
    return handler.includes(`'${tabId}'`);
  });
}

function enforceEmployerSidebar() {
  const profileItem = findMenuItemByTab('profile');
  const resumeItem = findMenuItemByTab('resume');
  const favoritesItem = findMenuItemByTab('favorites');
  const responsesItem = findMenuItemByTab('responses');
  const contactsItem = findMenuItemByTab('contacts');

  setMenuItemLabel(profileItem, 'Данные компании');
  setMenuItemLabel(resumeItem, 'Разместить вакансию');

  if (favoritesItem) {
    favoritesItem.style.display = 'none';
    favoritesItem.classList.remove('active');
  }

  if (responsesItem) {
    responsesItem.style.display = 'none';
    responsesItem.classList.remove('active');
  }
  if (contactsItem) {
    contactsItem.style.display = 'none';
    contactsItem.classList.remove('active');
  }

  const favoritesTab = document.getElementById('favoritesTab');
  if (favoritesTab) {
    favoritesTab.style.display = 'none';
    favoritesTab.classList.remove('active');
  }

  const responsesTab = document.getElementById('responsesTab');
  if (responsesTab) {
    responsesTab.style.display = 'none';
    responsesTab.classList.remove('active');
  }
  const contactsTab = document.getElementById('contactsTab');
  if (contactsTab) {
    contactsTab.style.display = 'none';
    contactsTab.classList.remove('active');
  }
}

function getInputValue(id) {
  return document.getElementById(id)?.value?.trim() || '';
}

function getTagValues(containerId) {
  const container = document.getElementById(containerId);
  if (!container) {
    return [];
  }
  return [...container.querySelectorAll('.tag:not(.add-tag)')]
    .map((tag) => tag.textContent.trim())
    .filter(Boolean);
}

function getProjectValues() {
  return [...document.querySelectorAll('#projectsContainer .project-input')]
    .map((input) => input.value.trim())
    .filter(Boolean);
}

function renderProjectInputs(values = []) {
  const container = document.getElementById('projectsContainer');
  if (!container) {
    return;
  }

  const normalized = values.slice(0, MAX_PROJECTS);
  const withFallback = normalized.length ? normalized : [''];

  container.innerHTML = withFallback.map((value, index) => `
    <div class="form-group project-item" data-index="${index + 1}">
      <label class="form-label">Проект ${index + 1}</label>
      <input type="text" class="form-input project-input" id="project${index + 1}" value="${escapeHtml(value)}" ${editMode ? '' : 'disabled'}>
    </div>
  `).join('');
}

function addProject() {
  if (!editMode) {
    alert('Сначала нажмите "Редактировать".');
    return;
  }

  const current = [...document.querySelectorAll('#projectsContainer .project-input')];
  if (current.length >= MAX_PROJECTS) {
    alert('Лимит проектов: максимум 5.');
    return;
  }

  const values = current.map((input) => input.value.trim());
  values.push('');
  renderProjectInputs(values);
  saveLocalProfileDraft();
  window.lucide?.createIcons();
}

window.addProject = addProject;

function profileDraftKey() {
  return currentUser ? `tramplin_profile_draft_${currentUser.id}` : '';
}

function saveLocalProfileDraft() {
  const key = profileDraftKey();
  if (!key) {
    return;
  }

  const draft = {
    firstName: getInputValue('firstName'),
    lastName: getInputValue('lastName'),
    middleName: getInputValue('middleName'),
    nickname: getInputValue('nickname'),
    university: getInputValue('university'),
    faculty: getInputValue('faculty'),
    graduationYear: getInputValue('graduationYear'),
    city: getInputValue('city'),
    locationType: getInputValue('locationType'),
    experience: getInputValue('experience'),
    email: getInputValue('email'),
    phone: getInputValue('phone'),
    telegram: getInputValue('telegram'),
    github: getInputValue('github'),
    headline: getInputValue('headline'),
    about: getInputValue('about'),
    projects: getProjectValues(),
    skills: getTagValues('skills'),
    repos: getTagValues('repos'),
  };

  localStorage.setItem(key, JSON.stringify(draft));
}

function fillTags(containerId, values) {
  const container = document.getElementById(containerId);
  if (!container) {
    return;
  }

  const addTag = container.querySelector('.add-tag');
  container.querySelectorAll('.tag:not(.add-tag)').forEach((tag) => tag.remove());

  (values || []).forEach((value) => {
    const tag = document.createElement('span');
    tag.className = 'tag';
    tag.textContent = value;
    if (addTag) {
      container.insertBefore(tag, addTag);
    } else {
      container.appendChild(tag);
    }
  });
}

function applyLocalProfileDraft() {
  const key = profileDraftKey();
  if (!key) {
    return;
  }

  const raw = localStorage.getItem(key);
  if (!raw) {
    return;
  }

  let draft;
  try {
    draft = JSON.parse(raw);
  } catch {
    return;
  }

  setInputValue('firstName', draft.firstName);
  setInputValue('lastName', draft.lastName);
  setInputValue('middleName', draft.middleName);
  setInputValue('nickname', draft.nickname);
  setInputValue('university', draft.university);
  setInputValue('faculty', draft.faculty);
  setInputValue('graduationYear', draft.graduationYear);
  setInputValue('city', draft.city);
  setInputValue('experience', draft.experience);
  setInputValue('email', draft.email);
  setInputValue('phone', draft.phone);
  setInputValue('telegram', draft.telegram);
  setInputValue('github', draft.github);
  setInputValue('headline', draft.headline);
  setInputValue('about', draft.about);
  renderProjectInputs(draft.projects || []);
  fillTags('skills', draft.skills || []);
  fillTags('repos', draft.repos || []);
}

function buildSeekerProfilePayload() {
  const displayName = [getInputValue('firstName'), getInputValue('lastName'), getInputValue('middleName')]
    .filter(Boolean)
    .join(' ');

  return {
    display_name: displayName || currentUser.display_name || 'Seeker',
    university: getInputValue('university'),
    faculty: getInputValue('faculty'),
    course: getInputValue('graduationYear'),
    headline: getInputValue('headline'),
    about: getInputValue('about'),
    location: getInputValue('city'),
    location_type: 'remote',
    experience: getInputValue('experience') || 'junior',
    skills: getTagValues('skills'),
    projects: getProjectValues(),
    repos: getTagValues('repos'),
    phone: getInputValue('phone'),
    telegram: getInputValue('telegram'),
    github: getInputValue('github'),
  };
}

function buildEmployerProfilePayload() {
  return {
    display_name: getInputValue('nickname') || currentUser.display_name || 'Employer',
    company_name: getInputValue('firstName'),
    website: getInputValue('lastName'),
    inn: getInputValue('middleName'),
    company_email: getInputValue('faculty'),
    verification_note: getInputValue('about'),
  };
}

function getBrowserFavoritesForProfile() {
  const userRaw = localStorage.getItem('tramplin_user') || sessionStorage.getItem('tramplin_user');
  let parsedUser = null;
  try {
    parsedUser = userRaw ? JSON.parse(userRaw) : null;
  } catch {
    parsedUser = null;
  }

  const identity = currentUser?.id || currentUser?.email || parsedUser?.id || parsedUser?.email || 'guest';
  const scopedKey = `tramplin_browser_favorites:${identity}`;

  try {
    const raw = localStorage.getItem(scopedKey) || '[]';
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed
      .map((item) => {
        if (typeof item === 'string') {
          return { opportunity_key: item, title: item, type: 'vacancy' };
        }
        if (item && typeof item === 'object') {
          return item;
        }
        return null;
      })
      .filter(Boolean)
      .filter((item) => !FORBIDDEN_DEMO_COMPANIES.has((item.company_name || '').trim()));
  } catch {
    return [];
  }
}

function splitFavoritesByType(items) {
  const vacancies = [];
  const events = [];
  const eventTypes = new Set(['event', 'career_event']);
  (items || []).forEach((item) => {
    if (eventTypes.has((item.type || '').toLowerCase())) {
      events.push(item);
    } else {
      vacancies.push(item);
    }
  });
  return { vacancies, events };
}

function escapeHtml(value) {
  return String(value || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function parseFavoriteOpportunityId(opportunityKey) {
  const match = String(opportunityKey || '').match(/(\d+)/);
  if (!match) {
    return null;
  }
  const id = Number(match[1]);
  return Number.isFinite(id) && id > 0 ? id : null;
}

function getFavoriteOpenUrl(item) {
  const type = String(item?.type || 'vacancy').toLowerCase();
  const id = parseFavoriteOpportunityId(item?.opportunity_key);
  if (!id) {
    return '';
  }
  if (type === 'vacancy') {
    return `vacancies.html?open=${id}`;
  }
  if (type === 'internship' || type === 'mentorship') {
    return `job.html?type=${encodeURIComponent(type)}&open=${id}`;
  }
  return '';
}

async function removeFavoriteFromProfile(item) {
  const opportunityKey = String(item?.opportunity_key || '').trim();
  if (!opportunityKey) {
    throw new Error('Не удалось определить элемент избранного.');
  }

  if (currentUser?.role === 'seeker') {
    const token = getStoredToken();
    const response = await fetch(`/social/favorites/by-key/${encodeURIComponent(opportunityKey)}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error('Не удалось удалить из избранного.');
    }
  } else {
    const userRaw = localStorage.getItem('tramplin_user') || sessionStorage.getItem('tramplin_user');
    let parsedUser = null;
    try {
      parsedUser = userRaw ? JSON.parse(userRaw) : null;
    } catch {
      parsedUser = null;
    }

    const identity = currentUser?.id || currentUser?.email || parsedUser?.id || parsedUser?.email || 'guest';
    const scopedKey = `tramplin_browser_favorites:${identity}`;
    const updated = getBrowserFavoritesForProfile().filter((favorite) => (
      String(favorite?.opportunity_key || '') !== opportunityKey
    ));
    localStorage.setItem(scopedKey, JSON.stringify(updated));
  }

  await loadFavoritesForProfile(currentUser?.role || 'seeker');
}

async function shareFavoriteFromProfile(item) {
  if (typeof window.shareOpportunityViaChat !== 'function') {
    throw new Error('Чат пока недоступен.');
  }

  const openUrl = getFavoriteOpenUrl(item);
  await window.shareOpportunityViaChat({
    id: item.opportunity_key || item.id || item.title || 'favorite',
    type: item.type || 'vacancy',
    title: item.title || 'Возможность',
    company: item.company_name || '',
    location: item.location || '',
    url: openUrl ? new URL(openUrl, window.location.href).toString() : '',
  });
}

function renderFavoriteCard(item) {
  const company = item.company_name || 'Компания';
  const title = item.title || 'Возможность';
  const location = item.location || 'Локация не указана';
  const type = item.type || 'vacancy';
  const isEvent = type === 'event' || type === 'career_event';
  const typeLabel = isEvent ? 'Мероприятие' : 'Вакансия';
  const logo = escapeHtml((company.trim()[0] || 'T').toUpperCase());
  const tags = (item.tags || []).slice(0, 3);

  return `
    <div class="contact-card">
      <div class="contact-avatar">${logo}</div>
      <div class="contact-info">
        <h4>${escapeHtml(title)}</h4>
        <p>${escapeHtml(company)} • ${escapeHtml(location)} • ${typeLabel}</p>
        <div class="contact-interests">
          ${(tags.length ? tags : ['Без тегов']).map((tag) => `<span class="interest-tag">${escapeHtml(tag)}</span>`).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderFavoritesInProfile(items) {
  const vacanciesGrid = document.querySelector('#favoritesVacancies .cards-grid');
  const eventsGrid = document.querySelector('#favoritesEvents .cards-grid');
  if (!vacanciesGrid || !eventsGrid) {
    return;
  }

  const safeItems = (items || []).filter(
    (item) => !FORBIDDEN_DEMO_COMPANIES.has((item.company_name || '').trim())
  );
  const { vacancies, events } = splitFavoritesByType(safeItems);

  vacanciesGrid.innerHTML = vacancies.length
    ? vacancies.map((item) => renderFavoriteCard(item)).join('')
    : '<div class="meta-item">Пока нет избранных вакансий.</div>';

  eventsGrid.innerHTML = events.length
    ? events.map((item) => renderFavoriteCard(item)).join('')
    : '<div class="meta-item">Пока нет избранных мероприятий.</div>';

  switchFavoritesTab('vacancies');
  window.lucide?.createIcons();
}

async function loadFavoritesForProfile(role) {
  if (role === 'seeker') {
    const data = await authorizedGet('/social/favorites/my');
    renderFavoritesInProfile(data.items || []);
    return;
  }

  renderFavoritesInProfile(getBrowserFavoritesForProfile());
}

function parseFavoriteItemFromNode(node) {
  const raw = node?.getAttribute('data-favorite-item') || '';
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function bindFavoriteCardsInteractions() {
  const grids = document.querySelectorAll('#favoritesVacancies .cards-grid, #favoritesEvents .cards-grid');
  grids.forEach((grid) => {
    if (grid.dataset.favoriteBound === '1') {
      return;
    }
    grid.dataset.favoriteBound = '1';

    grid.addEventListener('click', async (event) => {
      const card = event.target.closest('[data-favorite-card]');
      if (!card) {
        return;
      }

      const item = parseFavoriteItemFromNode(card);
      if (!item) {
        return;
      }

      const action = event.target.closest('[data-favorite-action]');
      if (action) {
        event.preventDefault();
        event.stopPropagation();

        try {
          const actionType = action.getAttribute('data-favorite-action');
          if (actionType === 'open') {
            const url = card.getAttribute('data-favorite-open-url') || '';
            if (url) {
              window.location.href = url;
            }
          } else if (actionType === 'share') {
            await shareFavoriteFromProfile(item);
          } else if (actionType === 'remove') {
            await removeFavoriteFromProfile(item);
          }
        } catch (error) {
          alert(error instanceof Error ? error.message : 'Не удалось выполнить действие.');
        }
        return;
      }

      const url = card.getAttribute('data-favorite-open-url') || '';
      if (url) {
        window.location.href = url;
      }
    });
  });
}

renderFavoriteCard = function renderFavoriteCardInteractive(item) {
  const company = item.company_name || 'Компания';
  const title = item.title || 'Возможность';
  const location = item.location || 'Локация не указана';
  const type = item.type || 'vacancy';
  const isEvent = type === 'event' || type === 'career_event';
  const typeLabel = isEvent ? 'Мероприятие' : 'Вакансия';
  const logo = escapeHtml((company.trim()[0] || 'T').toUpperCase());
  const tags = (item.tags || []).slice(0, 3);
  const openUrl = getFavoriteOpenUrl(item);
  const canOpen = Boolean(openUrl);
  const serializedItem = escapeHtml(JSON.stringify(item));

  return `
    <div class="contact-card" data-favorite-card="1" data-favorite-item="${serializedItem}" ${canOpen ? `data-favorite-open-url="${escapeHtml(openUrl)}"` : ''}>
      <div class="contact-avatar">${logo}</div>
      <div class="contact-info">
        <h4>${escapeHtml(title)}</h4>
        <p>${escapeHtml(company)} • ${escapeHtml(location)} • ${typeLabel}</p>
        <div class="contact-interests">
          ${(tags.length ? tags : ['Без тегов']).map((tag) => `<span class="interest-tag">${escapeHtml(tag)}</span>`).join('')}
        </div>
        <div class="contact-actions" style="margin-top: 10px; display: flex; gap: 8px; flex-wrap: wrap;">
          ${canOpen ? '<button class="contact-action" type="button" data-favorite-action="open">Подробнее</button>' : ''}
          <button class="contact-action" type="button" data-favorite-action="share">Поделиться</button>
          <button class="contact-action" type="button" data-favorite-action="remove">Убрать</button>
        </div>
      </div>
    </div>
  `;
};

renderFavoritesInProfile = function renderFavoritesInProfileInteractive(items) {
  const vacanciesGrid = document.querySelector('#favoritesVacancies .cards-grid');
  const eventsGrid = document.querySelector('#favoritesEvents .cards-grid');
  if (!vacanciesGrid || !eventsGrid) {
    return;
  }

  const safeItems = (items || []).filter(
    (item) => !FORBIDDEN_DEMO_COMPANIES.has((item.company_name || '').trim())
  );
  const { vacancies, events } = splitFavoritesByType(safeItems);

  vacanciesGrid.innerHTML = vacancies.length
    ? vacancies.map((item) => renderFavoriteCard(item)).join('')
    : '<div class="meta-item">Пока нет избранных вакансий.</div>';

  eventsGrid.innerHTML = events.length
    ? events.map((item) => renderFavoriteCard(item)).join('')
    : '<div class="meta-item">Пока нет избранных мероприятий.</div>';

  bindFavoriteCardsInteractions();
  switchFavoritesTab('vacancies');
  window.lucide?.createIcons();
};

async function loadEmployerOpportunities() {
  const container = document.getElementById('employerOpportunityList');
  if (!container || currentUser?.role !== 'employer') {
    return;
  }

  try {
    const response = await authorizedGet('/opportunities/employer/my');
    const items = Array.isArray(response.items) ? response.items : [];
    if (!items.length) {
      container.innerHTML = '<div class="meta-item">Пока нет опубликованных вакансий.</div>';
      return;
    }

    container.innerHTML = `
      <h3 style="margin-bottom: 12px;"><i data-lucide="list"></i> Мои вакансии</h3>
      <div class="cards-grid">
        ${items.map((item) => `
          <div class="contact-card">
            <div class="contact-avatar">${escapeHtml((item.company || 'C')[0] || 'C')}</div>
            <div class="contact-info">
              <h4>${escapeHtml(item.title || 'Вакансия')}</h4>
              <p>${escapeHtml(item.company || 'Компания')} • ${escapeHtml(item.location || '')}</p>
              <div class="contact-interests">
                <span class="interest-tag">${escapeHtml(item.type || 'vacancy')}</span>
                <span class="interest-tag">${escapeHtml(item.status || 'active')}</span>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
    window.lucide?.createIcons();
  } catch {
    container.innerHTML = '<div class="meta-item">Не удалось загрузить список вакансий.</div>';
  }
}

function clearDemoProfileTemplate() {
  setTextValue('profileName', 'Профиль');
  setRoleText('');
  setAvatar('U');

  document.querySelectorAll('.form-input').forEach((input) => {
    input.value = '';
  });
  document.querySelectorAll('.form-textarea').forEach((textarea) => {
    textarea.value = '';
  });
  renderProjectInputs(['']);

  const skillsContainer = document.getElementById('skills');
  skillsContainer?.querySelectorAll('.tag:not(.add-tag)').forEach((tag) => tag.remove());

  const reposContainer = document.getElementById('repos');
  reposContainer?.querySelectorAll('.tag:not(.add-tag)').forEach((tag) => tag.remove());

  document.querySelectorAll('.stat-item .stat-value').forEach((valueNode) => {
    valueNode.textContent = '0';
  });

  const responsesBody = document.querySelector('#responsesTab tbody');
  if (responsesBody) {
    responsesBody.innerHTML = '<tr><td colspan="4">Пока нет откликов.</td></tr>';
  }

}

function hideProfileContactsSection() {
  const emailSection = document.getElementById('email')?.closest('.form-section');
  if (emailSection) {
    emailSection.style.display = 'none';
  }
}

function renderApplicationsForProfile() {
  const responsesBody = document.querySelector('#responsesTab tbody');
  if (!responsesBody) {
    return;
  }

  let applications = [];
  try {
    const raw = localStorage.getItem('tramplin_applications') || '[]';
    const parsed = JSON.parse(raw);
    applications = Array.isArray(parsed) ? parsed : [];
  } catch {
    applications = [];
  }

  if (!applications.length) {
    responsesBody.innerHTML = '<tr><td colspan="4">Пока нет откликов.</td></tr>';
    return;
  }

  const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  responsesBody.innerHTML = applications.map((item) => {
    const date = item.applied_at ? dateFormatter.format(new Date(item.applied_at)) : '-';
    return `
      <tr>
        <td>${escapeHtml(item.company_name || 'Компания')}</td>
        <td>${escapeHtml(item.title || 'Возможность')}</td>
        <td>${escapeHtml(date)}</td>
        <td><span class="status-badge status-pending">На рассмотрении</span></td>
      </tr>
    `;
  }).join('');
}

async function renderApplicationsForProfileV2() {
  const responsesBody = document.querySelector('#responsesTab tbody');
  if (!responsesBody || currentUser?.role !== 'seeker') {
    return;
  }

  let applications = [];
  try {
    const data = await authorizedGet('/applications/me');
    applications = Array.isArray(data.items) ? data.items : [];
  } catch {
    applications = [];
  }

  if (!applications.length) {
    responsesBody.innerHTML = '<tr><td colspan="4">Пока нет откликов.</td></tr>';
    return;
  }

  const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  responsesBody.innerHTML = applications.map((item) => {
    const date = item.created_at ? dateFormatter.format(new Date(item.created_at)) : '-';
    return `
      <tr>
        <td>ID ${item.opportunity_id}</td>
        <td>Отклик</td>
        <td>${escapeHtml(date)}</td>
        <td><span class="status-badge status-pending">На рассмотрении</span></td>
      </tr>
    `;
  }).join('');
}

function fillSkills(skills) {
  const skillsContainer = document.getElementById('skills');
  if (!skillsContainer) {
    return;
  }

  const addTag = skillsContainer.querySelector('.add-tag');
  skillsContainer.querySelectorAll('.tag:not(.add-tag)').forEach((tag) => tag.remove());

  (skills || []).forEach((skill) => {
    const tag = document.createElement('span');
    tag.className = 'tag';
    tag.textContent = skill;
    if (addTag) {
      skillsContainer.insertBefore(tag, addTag);
    } else {
      skillsContainer.appendChild(tag);
    }
  });
}

function fillSeekerProfile(me, dashboard) {
  applySeekerLayout();
  const nameParts = splitDisplayName(me.display_name);
  const initials = (me.display_name || me.email || 'U')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  setTextValue('profileName', me.display_name || 'Профиль');
  setRoleText('Соискатель');
  setAvatar(initials);

  setInputValue('firstName', nameParts.firstName);
  setInputValue('lastName', nameParts.lastName);
  setInputValue('middleName', nameParts.middleName);
  setInputValue('nickname', me.email ? me.email.split('@')[0] : '');
  setInputValue('university', dashboard.university || '');
  setInputValue('faculty', dashboard.faculty || '');
  setInputValue('graduationYear', dashboard.course || '');
  setInputValue('city', dashboard.location || '');
  setInputValue('experience', dashboard.experience || 'junior');
  setInputValue('email', me.email || '');
  setInputValue('phone', dashboard.phone || '');
  setInputValue('telegram', dashboard.telegram || '');
  setInputValue('github', dashboard.github || '');
  setInputValue('headline', dashboard.headline || '');
  setInputValue('about', dashboard.about || dashboard.bio || '');

  fillSkills(dashboard.skills);
  renderProjectInputs(dashboard.projects || []);
  fillTags('repos', dashboard.repos || []);

  setStat(0, 'Навыки', dashboard.skills.length);
  setStat(1, 'Избранное', dashboard.favorites_count);
  const statItems = document.querySelectorAll('.stat-item');
  if (statItems[2]) {
    statItems[2].style.display = 'none';
  }
  const resumeItem = findMenuItemByTab('resume');
  setMenuItemLabel(resumeItem, 'Навыки');
  hideProfileContactsSection();
}

function applyEmployerLabels() {
  applyEmployerMinimalLayout();
  setRoleText('Работодатель');
  setSectionHeading('firstName', 'Основная информация');
  setSectionHeading('university', 'Компания');
  setSectionHeading('email', 'Контакты');

  setFormLabel('firstName', 'Компания');
  setFormLabel('lastName', 'Сайт');
  setFormLabel('middleName', 'ИНН');
  setFormLabel('nickname', 'Контактное лицо');
  setFormLabel('university', 'Статус верификации');
  setFormLabel('faculty', 'Корпоративная почта');
  setFormLabel('graduationYear', 'Email для входа');
  setFormLabel('email', 'Основной email');

  const tabs = document.querySelectorAll('.profile-menu-item');
  if (tabs[0]) tabs[0].lastChild.textContent = ' Данные компании';
  if (tabs[1]) tabs[1].lastChild.textContent = ' Разместить вакансию';
  if (tabs[2]) tabs[2].style.display = 'none';
  if (tabs[3]) tabs[3].style.display = 'none';
  const mainHeaders = document.querySelectorAll('.content-header h2');
  if (mainHeaders[0]) mainHeaders[0].textContent = 'Данные компании';
  if (mainHeaders[1]) mainHeaders[1].textContent = 'Разместить вакансию';

  const favoritesTab = document.getElementById('favoritesTab');
  if (favoritesTab) {
    favoritesTab.style.display = 'none';
  }
  const responsesTab = document.getElementById('responsesTab');
  if (responsesTab) {
    responsesTab.style.display = 'none';
  }
}

function applyEmployerLabelsV2() {
  applyEmployerMinimalLayout();
  setRoleText('Работодатель');
  setSectionHeading('firstName', 'Основная информация');
  setSectionHeading('university', 'Компания');
  setSectionHeading('email', 'Контакты');

  setFormLabel('firstName', 'Компания');
  setFormLabel('lastName', 'Сайт');
  setFormLabel('middleName', 'ИНН');
  setFormLabel('nickname', 'Контактное лицо');
  setFormLabel('university', 'Статус верификации');
  setFormLabel('faculty', 'Корпоративная почта');
  setFormLabel('graduationYear', 'Email для входа');
  setFormLabel('email', 'Основной email');

  enforceEmployerSidebar();

  const mainHeaders = document.querySelectorAll('.content-header h2');
  if (mainHeaders[0]) mainHeaders[0].textContent = 'Данные компании';
  if (mainHeaders[1]) mainHeaders[1].textContent = 'Разместить вакансию';

  enforceEmployerSidebar();
  [1, 2, 3].forEach((idx) => {
    const toggle = document.querySelectorAll('#settingsTab .toggle')[idx];
    const option = toggle?.closest('.privacy-option');
    if (option) option.style.display = 'none';
  });
  hideProfileContactsSection();
}

function fillEmployerProfile(me, dashboard) {
  const initials = (dashboard.company_name || me.display_name || me.email || 'E')
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  applyEmployerLabelsV2();

  setTextValue('profileName', dashboard.company_name || me.display_name || 'Профиль компании');
  setAvatar(initials);

  setInputValue('firstName', dashboard.company_name || '');
  setInputValue('lastName', dashboard.website || '');
  setInputValue('middleName', dashboard.inn || '');
  setInputValue('nickname', me.display_name || '');
  setInputValue('university', dashboard.verification_status || 'pending');
  setInputValue('faculty', dashboard.company_email || '');
  setInputValue('graduationYear', me.email || '');
  setInputValue('email', me.email || '');
  setInputValue('about', dashboard.verification_note || '');
  fillSkills(dashboard.skills || []);

  setStat(0, 'Активные', dashboard.active_opportunities);
  setStat(1, 'Черновики', dashboard.planned_opportunities);
  setStat(2, 'Всего', dashboard.active_opportunities + dashboard.planned_opportunities);
}

function enforceCuratorSidebar() {
  const profileItem = findMenuItemByTab('profile');
  const settingsItem = findMenuItemByTab('settings');
  const resumeItem = findMenuItemByTab('resume');
  const favoritesItem = findMenuItemByTab('favorites');
  const responsesItem = findMenuItemByTab('responses');
  const contactsItem = findMenuItemByTab('contacts');

  setMenuItemLabel(profileItem, 'Панель куратора');
  setMenuItemLabel(settingsItem, 'Настройки');

  [resumeItem, favoritesItem, responsesItem, contactsItem].forEach((item) => {
    if (!item) {
      return;
    }
    item.style.display = 'none';
    item.classList.remove('active');
  });

  ['resumeTab', 'favoritesTab', 'responsesTab', 'contactsTab'].forEach((tabId) => {
    const tab = document.getElementById(tabId);
    if (!tab) {
      return;
    }
    tab.style.display = 'none';
    tab.classList.remove('active');
  });
}

function fillCuratorProfile(me, employers = []) {
  const displayName = me.display_name || 'Curator';
  const initials = (displayName || me.email || 'C')
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  setTextValue('profileName', displayName);
  setRoleText(me.is_admin ? 'Администратор платформы' : 'Куратор платформы');
  setAvatar(initials);

  setSectionHeading('firstName', 'Данные куратора');
  setSectionHeading('email', 'Контакты');

  setFormLabel('firstName', 'Имя');
  setFormLabel('lastName', 'Роль');
  setFormLabel('middleName', 'Статус');
  setFormLabel('nickname', 'Доступ');
  setFormLabel('email', 'Email');

  setInputValue('firstName', displayName);
  setInputValue('lastName', me.is_admin ? 'Администратор' : 'Куратор');
  setInputValue('middleName', 'Активен');
  setInputValue('nickname', me.is_admin ? 'Создание кураторов доступно' : 'Модерация и верификация');
  setInputValue('email', me.email || '');
  setInputValue('about', 'Кабинет куратора активен. Используйте интерфейс для проверки компаний и контента.');

  ['university', 'faculty', 'graduationYear', 'city', 'locationType', 'experience', 'phone', 'telegram', 'github', 'headline'].forEach((id) => {
    const group = document.getElementById(id)?.closest('.form-group');
    if (group) {
      group.style.display = 'none';
    }
  });

  const pendingCount = employers.filter((item) => item.verification_status === 'pending').length;
  const approvedCount = employers.filter((item) => item.verification_status === 'approved').length;
  const rejectedCount = employers.filter((item) => item.verification_status === 'rejected').length;

  setStat(0, 'На проверке', pendingCount);
  setStat(1, 'Одобрено', approvedCount);
  setStat(2, 'Отклонено', rejectedCount);

  enforceCuratorSidebar();
  ensureCuratorModerationPanels();
  loadCuratorModerationData();
  switchProfileTab('profile');
}

const curatorModerationState = {
  employers: [],
  seekers: [],
  opportunities: [],
  activeTab: 'employers',
};

function getCuratorStatusMeta(status) {
  const normalized = String(status || 'pending').toLowerCase();
  if (normalized === 'approved' || normalized === 'accepted' || normalized === 'active') {
    return { label: 'Одобрено', className: 'status-approved' };
  }
  if (normalized === 'rejected') {
    return { label: 'Отклонено', className: 'status-rejected' };
  }
  return { label: 'На проверке', className: 'status-pending' };
}

function updateCuratorStats() {
  setStat(0, 'Работодатели', curatorModerationState.employers.length);
  setStat(1, 'Соискатели', curatorModerationState.seekers.length);
  setStat(2, 'Возможности', curatorModerationState.opportunities.length);
}

function ensureCuratorModerationPanels() {
  const profileTab = document.getElementById('profileTab');
  if (profileTab && !document.getElementById('curatorModerationPanel')) {
    const section = document.createElement('section');
    section.className = 'form-section curator-panel';
    section.id = 'curatorModerationPanel';
    section.innerHTML = `
      <div class="curator-panel-head">
        <div>
          <h3><i data-lucide="shield-check"></i> Модерация платформы</h3>
          <p class="curator-panel-copy">Проверяйте работодателей, кабинеты соискателей и карточки возможностей из одного места.</p>
        </div>
      </div>
      <div class="curator-tabs">
        <button type="button" class="profile-tab active" data-curator-tab="employers">Работодатели</button>
        <button type="button" class="profile-tab" data-curator-tab="seekers">Соискатели</button>
        <button type="button" class="profile-tab" data-curator-tab="opportunities">Возможности</button>
      </div>
      <div id="curatorModerationContent"></div>
    `;
    profileTab.appendChild(section);
  }

  const settingsTab = document.getElementById('settingsTab');
  if (settingsTab && !document.getElementById('curatorCreatePanel')) {
    const section = document.createElement('section');
    section.className = 'settings-group curator-settings-panel';
    section.id = 'curatorCreatePanel';
    section.innerHTML = `
      <h4>Управление кураторами</h4>
      <p class="curator-panel-copy" id="curatorCreateHint">Только администратор может создавать новые учетные записи кураторов.</p>
      <form id="curatorCreateForm" class="curator-create-form" style="display:none;">
        <input type="text" class="form-input" id="curatorCreateName" placeholder="Имя куратора">
        <input type="email" class="form-input" id="curatorCreateEmail" placeholder="Email">
        <input type="password" class="form-input" id="curatorCreatePassword" placeholder="Пароль">
        <input type="password" class="form-input" id="curatorCreatePasswordConfirm" placeholder="Подтверждение пароля">
        <button type="submit" class="btn btn-primary">Создать куратора</button>
      </form>
    `;
    settingsTab.appendChild(section);
  }

  const createForm = document.getElementById('curatorCreateForm');
  const createHint = document.getElementById('curatorCreateHint');
  if (createForm) {
    createForm.style.display = currentUser?.is_admin ? 'grid' : 'none';
  }
  if (createHint) {
    createHint.textContent = currentUser?.is_admin
      ? 'Администратор может создать нового куратора прямо из кабинета.'
      : 'Создание новых кураторов доступно только администратору.';
  }
}

function buildCuratorEmployerCard(item) {
  const verificationMeta = getCuratorStatusMeta(item.verification_status);
  const moderationMeta = getCuratorStatusMeta(item.moderation_status);
  return `
    <article class="curator-card" data-kind="employers" data-id="${item.id}">
      <div class="curator-card-head">
        <div>
          <h4>${escapeHtml(item.company_name || 'Компания')}</h4>
          <p>${escapeHtml(item.display_name || '')} • ${escapeHtml(item.account_email || '')}</p>
        </div>
        <div class="curator-badges">
          <span class="status-badge ${verificationMeta.className}">Верификация: ${verificationMeta.label}</span>
          <span class="status-badge ${moderationMeta.className}">Контент: ${moderationMeta.label}</span>
        </div>
      </div>
      <div class="curator-card-meta">
        <span>Сайт: ${escapeHtml(item.website || '—')}</span>
        <span>ИНН: ${escapeHtml(item.inn || '—')}</span>
        <span>Метод: ${escapeHtml(item.verification_method || '—')}</span>
        <span>Значение: ${escapeHtml(item.verification_value || '—')}</span>
      </div>
      <label class="curator-field-label">Комментарий по верификации</label>
      <textarea class="form-textarea curator-note" data-note-type="verification">${escapeHtml(item.verification_note || '')}</textarea>
      <div class="curator-actions">
        <button type="button" class="contact-action" data-curator-verify="approved">Одобрить</button>
        <button type="button" class="contact-action" data-curator-verify="pending">На проверку</button>
        <button type="button" class="contact-action" data-curator-verify="rejected">Отклонить</button>
      </div>
      <label class="curator-field-label">Комментарий по кабинету работодателя</label>
      <textarea class="form-textarea curator-note" data-note-type="moderation">${escapeHtml(item.moderation_note || '')}</textarea>
      <div class="curator-actions">
        <button type="button" class="contact-action" data-curator-moderate="approved">Одобрить кабинет</button>
        <button type="button" class="contact-action" data-curator-moderate="pending">На доработку</button>
        <button type="button" class="contact-action" data-curator-moderate="rejected">Скрыть кабинет</button>
      </div>
    </article>
  `;
}

function buildCuratorSeekerCard(item) {
  const moderationMeta = getCuratorStatusMeta(item.moderation_status);
  return `
    <article class="curator-card" data-kind="seekers" data-id="${item.id}">
      <div class="curator-card-head">
        <div>
          <h4>${escapeHtml(item.display_name || 'Соискатель')}</h4>
          <p>${escapeHtml(item.university || '')} • ${escapeHtml(item.account_email || '')}</p>
        </div>
        <div class="curator-badges">
          <span class="status-badge ${moderationMeta.className}">Контент: ${moderationMeta.label}</span>
        </div>
      </div>
      <div class="curator-card-meta">
        <span>Факультет: ${escapeHtml(item.faculty || '—')}</span>
        <span>Курс: ${escapeHtml(item.course || '—')}</span>
        <span>Навыки: ${escapeHtml((item.skills || []).join(', ') || '—')}</span>
      </div>
      <p class="curator-card-text">${escapeHtml(item.headline || item.about || 'Профиль без дополнительного описания.')}</p>
      <label class="curator-field-label">Комментарий модератора</label>
      <textarea class="form-textarea curator-note" data-note-type="moderation">${escapeHtml(item.moderation_note || '')}</textarea>
      <div class="curator-actions">
        <button type="button" class="contact-action" data-curator-moderate="approved">Одобрить профиль</button>
        <button type="button" class="contact-action" data-curator-moderate="pending">На доработку</button>
        <button type="button" class="contact-action" data-curator-moderate="rejected">Скрыть профиль</button>
      </div>
    </article>
  `;
}

function buildCuratorOpportunityCard(item) {
  const moderationMeta = getCuratorStatusMeta(item.moderation_status);
  const publicationMeta = getCuratorStatusMeta(item.status === 'active' ? 'approved' : item.status === 'draft' ? 'pending' : 'rejected');
  return `
    <article class="curator-card" data-kind="opportunities" data-id="${item.id}">
      <div class="curator-card-head">
        <div>
          <h4>${escapeHtml(item.title || 'Карточка возможности')}</h4>
          <p>${escapeHtml(item.owner_company_name || item.company_name || '')} • ${escapeHtml(item.owner_email || '')}</p>
        </div>
        <div class="curator-badges">
          <span class="status-badge ${publicationMeta.className}">Публикация: ${escapeHtml(item.status || 'active')}</span>
          <span class="status-badge ${moderationMeta.className}">Контент: ${moderationMeta.label}</span>
        </div>
      </div>
      <div class="curator-card-meta">
        <span>Тип: ${escapeHtml(item.type || '—')}</span>
        <span>Локация: ${escapeHtml(item.location || '—')}</span>
        <span>Дата: ${escapeHtml(item.created_at || '—')}</span>
      </div>
      <label class="curator-field-label">Комментарий модератора</label>
      <textarea class="form-textarea curator-note" data-note-type="moderation">${escapeHtml(item.moderation_note || '')}</textarea>
      <div class="curator-actions">
        <button type="button" class="contact-action" data-curator-moderate="approved">Одобрить карточку</button>
        <button type="button" class="contact-action" data-curator-moderate="pending">На доработку</button>
        <button type="button" class="contact-action" data-curator-moderate="rejected">Скрыть карточку</button>
      </div>
    </article>
  `;
}

function renderCuratorModerationPanel() {
  const content = document.getElementById('curatorModerationContent');
  if (!content) return;

  document.querySelectorAll('[data-curator-tab]').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-curator-tab') === curatorModerationState.activeTab);
  });

  const items = curatorModerationState[curatorModerationState.activeTab] || [];
  if (!items.length) {
    content.innerHTML = '<div class="meta-item">Пока нет записей для модерации.</div>';
    return;
  }

  if (curatorModerationState.activeTab === 'employers') {
    content.innerHTML = `<div class="curator-grid">${items.map(buildCuratorEmployerCard).join('')}</div>`;
  } else if (curatorModerationState.activeTab === 'seekers') {
    content.innerHTML = `<div class="curator-grid">${items.map(buildCuratorSeekerCard).join('')}</div>`;
  } else {
    content.innerHTML = `<div class="curator-grid">${items.map(buildCuratorOpportunityCard).join('')}</div>`;
  }

  window.lucide?.createIcons();
}

async function loadCuratorModerationData() {
  if (currentUser?.role !== 'curator') {
    return;
  }

  ensureCuratorModerationPanels();

  try {
    const [employers, seekers, opportunities] = await Promise.all([
      authorizedGet('/curators/profiles/employers').catch(() => []),
      authorizedGet('/curators/profiles/seekers').catch(() => []),
      authorizedGet('/curators/opportunities').catch(() => []),
    ]);

    curatorModerationState.employers = Array.isArray(employers) ? employers : [];
    curatorModerationState.seekers = Array.isArray(seekers) ? seekers : [];
    curatorModerationState.opportunities = Array.isArray(opportunities) ? opportunities : [];
    updateCuratorStats();
    renderCuratorModerationPanel();
  } catch {
    renderCuratorModerationPanel();
  }
}

function getToggleStateByOrder(index) {
  const toggles = document.querySelectorAll('#settingsTab .toggle');
  return Boolean(toggles[index]?.classList.contains('active'));
}

function setToggleStateByOrder(index, value) {
  const toggles = document.querySelectorAll('#settingsTab .toggle');
  const toggle = toggles[index];
  if (!toggle) return;
  toggle.classList.toggle('active', Boolean(value));
}

async function loadUserSettings() {
  if (!currentUser || currentUser.role === 'curator') {
    return;
  }

  try {
    const data = await authorizedGet('/settings');
    setToggleStateByOrder(0, data.is_public_profile);
    setToggleStateByOrder(1, data.is_resume_visible);
    setToggleStateByOrder(2, data.is_responses_visible);
    setToggleStateByOrder(3, data.is_favorites_visible);
    setToggleStateByOrder(4, data.email_notifications_enabled);
    setToggleStateByOrder(5, data.response_notifications_enabled);

    if (currentUser.role === 'employer') {
      [1, 2, 3].forEach((idx) => {
        const toggle = document.querySelectorAll('#settingsTab .toggle')[idx];
        const option = toggle?.closest('.privacy-option');
        if (option) option.style.display = 'none';
      });
    }
  } catch {
  }
}

function togglePrivacy(element) {
  element.classList.toggle('active');
}

async function saveSettings() {
  if (!currentUser || currentUser.role === 'curator') {
    alert('Settings are not available for this role.');
    return;
  }

  const payload = {
    is_public_profile: getToggleStateByOrder(0),
    is_resume_visible: currentUser.role === 'seeker' ? getToggleStateByOrder(1) : false,
    is_responses_visible: currentUser.role === 'seeker' ? getToggleStateByOrder(2) : false,
    is_favorites_visible: currentUser.role === 'seeker' ? getToggleStateByOrder(3) : false,
    email_notifications_enabled: getToggleStateByOrder(4),
    response_notifications_enabled: getToggleStateByOrder(5),
  };

  try {
    await authorizedJson('/settings', 'PUT', payload);
    alert('Settings were saved.');
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Could not save settings.';
    alert(message);
  }
}

async function initProfile() {
  const token = getStoredToken();
  if (!token) {
    window.location.href = 'index.html';
    return;
  }

  try {
    const me = await authorizedGet('/me');
    currentUser = me;

    if (me.role === 'seeker') {
      const dashboard = await authorizedGet('/seeker/dashboard');
      fillSeekerProfile(me, dashboard);
    } else if (me.role === 'employer') {
      const dashboard = await authorizedGet('/employer/dashboard');
      fillEmployerProfile(me, dashboard);
    } else if (me.role === 'curator') {
      let employers = [];
      try {
        const data = await authorizedGet('/curators/employers');
        employers = Array.isArray(data) ? data : [];
      } catch {
        employers = [];
      }
      fillCuratorProfile(me, employers);
    } else {
      alert('Профиль для этой роли пока не настроен.');
      window.location.href = 'index.html';
      return;
    }

    applyLocalProfileDraft();
    await loadFavoritesForProfile(me.role);
    renderApplicationsForProfile();
    await renderApplicationsForProfileV2();
    await loadEmployerOpportunities();
    await loadUserSettings();

    const storage = localStorage.getItem('tramplin_token') ? localStorage : sessionStorage;
    storage.setItem('tramplin_user', JSON.stringify(me));
    window.lucide?.createIcons();
  } catch (error) {
    const authFailed = error?.status === 401 || String(error?.message || '').includes('Could not validate user');
    if (authFailed) {
      clearStoredSession();
      alert('Сессия недействительна или истекла. Войдите снова.');
      window.location.href = 'index.html';
      return;
    }

    alert(error instanceof Error ? error.message : 'Не удалось загрузить профиль.');
  }
}

function openRequestedTabFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const hashTab = window.location.hash ? window.location.hash.replace('#', '').trim() : '';
  const tab = params.get('tab') || hashTab;
  if (!tab) {
    return;
  }

  const allowedTabs = new Set(['profile', 'resume', 'favorites', 'responses', 'settings']);
  if (!allowedTabs.has(tab)) {
    return;
  }

  if (currentUser?.role === 'employer' && (tab === 'favorites' || tab === 'responses')) {
    switchProfileTab('profile');
    return;
  }

  if (currentUser?.role === 'curator' && tab !== 'profile' && tab !== 'settings') {
    switchProfileTab('profile');
    return;
  }

  switchProfileTab(tab);
}

function hideUnusedProfileSections() {
}

function hideProfileContactsSection() {
}

function renderContactsInProfile(items) {
  const container = document.querySelector('#contactsTab .cards-grid');
  if (!container) {
    return;
  }

  if (!Array.isArray(items) || !items.length) {
    container.innerHTML = '<div class="meta-item">Пока нет контактов.</div>';
    return;
  }

  container.innerHTML = items.map((item) => {
    const initials = (item.display_name || item.email || 'U').trim().charAt(0).toUpperCase() || 'U';
    return `
      <div class="contact-card">
        <div class="contact-avatar">${escapeHtml(initials)}</div>
        <div class="contact-info">
          <h4>${escapeHtml(item.display_name || 'Соискатель')}</h4>
          <p>${escapeHtml(item.email || '')}</p>
          <div class="contact-interests">
            <span class="interest-tag">Контакт</span>
            <span class="interest-tag">Платформа</span>
          </div>
        </div>
        <div class="contact-actions">
          <button class="contact-action" type="button" data-copy-email="${escapeHtml(item.email || '')}">
            Скопировать email
          </button>
        </div>
      </div>
    `;
  }).join('');

  container.querySelectorAll('[data-copy-email]').forEach((button) => {
    button.addEventListener('click', async () => {
      const email = button.getAttribute('data-copy-email') || '';
      try {
        await navigator.clipboard.writeText(email);
        alert('Email скопирован.');
      } catch {
        alert(email);
      }
    });
  });
}

async function loadContactsForProfile(role) {
  if (role !== 'seeker') {
    renderContactsInProfile([]);
    return;
  }

  try {
    const data = await authorizedGet('/social/contacts/my');
    renderContactsInProfile(data.items || []);
  } catch {
    renderContactsInProfile([]);
  }
}

function showAddContact() {
  if (currentUser?.role !== 'seeker') {
    alert('Контакты доступны только соискателям.');
    return;
  }

  const friendEmail = prompt('Введите email соискателя:');
  if (!friendEmail) {
    return;
  }

  authorizedJson('/social/contacts', 'POST', { friend_email: friendEmail.trim() })
    .then(() => loadContactsForProfile(currentUser.role))
    .then(() => {
      alert('Контакт добавлен.');
    })
    .catch((error) => {
      alert(error instanceof Error ? error.message : 'Не удалось добавить контакт.');
    });
}

function fillSeekerProfile(me, dashboard) {
  applySeekerLayout();
  const nameParts = splitDisplayName(me.display_name);
  const initials = (me.display_name || me.email || 'U')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  setTextValue('profileName', me.display_name || 'Профиль');
  setRoleText('Соискатель');
  setAvatar(initials);

  setInputValue('firstName', nameParts.firstName);
  setInputValue('lastName', nameParts.lastName);
  setInputValue('middleName', nameParts.middleName);
  setInputValue('nickname', me.email ? me.email.split('@')[0] : '');
  setInputValue('university', dashboard.university || '');
  setInputValue('faculty', dashboard.faculty || '');
  setInputValue('graduationYear', dashboard.course || '');
  setInputValue('city', dashboard.location || '');
  setInputValue('experience', dashboard.experience || 'junior');
  setInputValue('email', me.email || '');
  setInputValue('phone', dashboard.phone || '');
  setInputValue('telegram', dashboard.telegram || '');
  setInputValue('github', dashboard.github || '');
  setInputValue('headline', dashboard.headline || '');
  setInputValue('about', dashboard.about || dashboard.bio || '');

  fillSkills(dashboard.skills);
  renderProjectInputs(dashboard.projects || []);
  fillTags('repos', dashboard.repos || []);

  setStat(0, 'Навыки', dashboard.skills.length);
  setStat(1, 'Избранное', dashboard.favorites_count);
  const statItems = document.querySelectorAll('.stat-item');
  if (statItems[2]) {
    statItems[2].style.display = 'none';
  }
  const resumeItem = findMenuItemByTab('resume');
  setMenuItemLabel(resumeItem, 'Навыки');
}

function applyEmployerLabelsV2() {
  applyEmployerMinimalLayout();
  setRoleText('Работодатель');
  setSectionHeading('firstName', 'Основная информация');
  setSectionHeading('university', 'Компания');
  setSectionHeading('email', 'Контакты');

  setFormLabel('firstName', 'Компания');
  setFormLabel('lastName', 'Сайт');
  setFormLabel('middleName', 'ИНН');
  setFormLabel('nickname', 'Контактное лицо');
  setFormLabel('university', 'Статус верификации');
  setFormLabel('faculty', 'Корпоративная почта');
  setFormLabel('graduationYear', 'Email для входа');
  setFormLabel('email', 'Основной email');

  enforceEmployerSidebar();

  const mainHeaders = document.querySelectorAll('.content-header h2');
  if (mainHeaders[0]) mainHeaders[0].textContent = 'Данные компании';
  if (mainHeaders[1]) mainHeaders[1].textContent = 'Разместить вакансию';

  [1, 2, 3, 4].forEach((idx) => {
    const toggle = document.querySelectorAll('#settingsTab .toggle')[idx];
    const option = toggle?.closest('.privacy-option');
    if (option) option.style.display = 'none';
  });
}

async function loadUserSettings() {
  if (!currentUser || currentUser.role === 'curator') {
    return;
  }

  try {
    const data = await authorizedGet('/settings');
    setToggleStateByOrder(0, data.is_public_profile);
    setToggleStateByOrder(1, data.is_resume_visible);
    setToggleStateByOrder(2, data.is_responses_visible);
    setToggleStateByOrder(3, data.is_favorites_visible);
    setToggleStateByOrder(4, data.is_contacts_visible);
    setToggleStateByOrder(5, data.email_notifications_enabled);
    setToggleStateByOrder(6, data.response_notifications_enabled);

    if (currentUser.role === 'employer') {
      [1, 2, 3, 4].forEach((idx) => {
        const toggle = document.querySelectorAll('#settingsTab .toggle')[idx];
        const option = toggle?.closest('.privacy-option');
        if (option) option.style.display = 'none';
      });
    }
  } catch {
  }
}

async function saveSettings() {
  if (!currentUser || currentUser.role === 'curator') {
    alert('Settings are not available for this role.');
    return;
  }

  const payload = {
    is_public_profile: getToggleStateByOrder(0),
    is_resume_visible: currentUser.role === 'seeker' ? getToggleStateByOrder(1) : false,
    is_responses_visible: currentUser.role === 'seeker' ? getToggleStateByOrder(2) : false,
    is_favorites_visible: currentUser.role === 'seeker' ? getToggleStateByOrder(3) : false,
    is_contacts_visible: currentUser.role === 'seeker' ? getToggleStateByOrder(4) : false,
    email_notifications_enabled: getToggleStateByOrder(5),
    response_notifications_enabled: getToggleStateByOrder(6),
  };

  try {
    await authorizedJson('/settings', 'PUT', payload);
    alert('Settings were saved.');
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Could not save settings.';
    alert(message);
  }
}

async function initProfile() {
  const token = getStoredToken();
  if (!token) {
    window.location.href = 'index.html';
    return;
  }

  try {
    const me = await authorizedGet('/me');
    currentUser = me;

    if (me.role === 'seeker') {
      const dashboard = await authorizedGet('/seeker/dashboard');
      fillSeekerProfile(me, dashboard);
    } else if (me.role === 'employer') {
      const dashboard = await authorizedGet('/employer/dashboard');
      fillEmployerProfile(me, dashboard);
    } else if (me.role === 'curator') {
      let employers = [];
      try {
        const data = await authorizedGet('/curators/employers');
        employers = Array.isArray(data) ? data : [];
      } catch {
        employers = [];
      }
      fillCuratorProfile(me, employers);
    } else {
      alert('Профиль для этой роли пока не настроен.');
      window.location.href = 'index.html';
      return;
    }

    applyLocalProfileDraft();
    await loadFavoritesForProfile(me.role);
    await loadContactsForProfile(me.role);
    renderApplicationsForProfile();
    await renderApplicationsForProfileV2();
    await loadEmployerOpportunities();
    await loadUserSettings();

    const storage = localStorage.getItem('tramplin_token') ? localStorage : sessionStorage;
    storage.setItem('tramplin_user', JSON.stringify(me));
    window.lucide?.createIcons();
  } catch (error) {
    const authFailed = error?.status === 401 || String(error?.message || '').includes('Could not validate user');
    if (authFailed) {
      clearStoredSession();
      alert('Сессия недействительна или истекла. Войдите снова.');
      window.location.href = 'index.html';
      return;
    }

    alert(error instanceof Error ? error.message : 'Не удалось загрузить профиль.');
  }
}

function openRequestedTabFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const hashTab = window.location.hash ? window.location.hash.replace('#', '').trim() : '';
  const tab = params.get('tab') || hashTab;
  if (!tab) {
    return;
  }

  const allowedTabs = new Set(['profile', 'resume', 'favorites', 'responses', 'contacts', 'settings']);
  if (!allowedTabs.has(tab)) {
    return;
  }

  if (currentUser?.role === 'employer' && (tab === 'favorites' || tab === 'responses' || tab === 'contacts')) {
    switchProfileTab('profile');
    return;
  }

  if (currentUser?.role === 'curator' && tab !== 'profile' && tab !== 'settings') {
    switchProfileTab('profile');
    return;
  }

  switchProfileTab(tab);
}

function configureProfileHeaderByRole() {
  const navVacancies = document.getElementById('navVacancies');
  if (!navVacancies || !currentUser) return;
  if (currentUser.role === 'employer') {
    navVacancies.textContent = 'Разместить вакансию';
    navVacancies.setAttribute('href', 'profile.html?tab=resume');
    return;
  }
  navVacancies.textContent = 'Вакансии';
  navVacancies.setAttribute('href', 'job.html?type=vacancy');
}

async function loadEmployerOpportunities() {
  const container = document.getElementById('employerOpportunityList');
  if (!container || currentUser?.role !== 'employer') return;

  try {
    const response = await authorizedGet('/opportunities/employer/my');
    const items = Array.isArray(response.items) ? response.items : [];

    if (!items.length) {
      container.innerHTML = '<div class="meta-item">Пока нет опубликованных вакансий.</div>';
      return;
    }

    container.innerHTML = `
      <h3 style="margin-bottom: 12px;"><i data-lucide="list"></i> Мои вакансии</h3>
      <div class="cards-grid">
        ${items.map((item) => `
          <div class="contact-card">
            <div class="contact-avatar">${escapeHtml((item.company || 'C')[0] || 'C')}</div>
            <div class="contact-info">
              <h4>${escapeHtml(item.title || 'Вакансия')}</h4>
              <p>${escapeHtml(item.company || 'Компания')} • ${escapeHtml(item.location || '')}</p>
              <div class="contact-interests">
                <span class="interest-tag">${escapeHtml(item.type || 'vacancy')}</span>
                <span class="interest-tag">${escapeHtml(item.status || 'active')}</span>
              </div>
              <div class="contact-actions" style="margin-top: 10px; display: flex; gap: 8px; flex-wrap: wrap;">
                <button class="contact-action" type="button" data-opportunity-open="${item.id}" data-opportunity-type="${escapeHtml(item.type || 'vacancy')}">Подробнее</button>
                <button class="contact-action" type="button" data-opportunity-edit="${item.id}">Редактировать</button>
                <button class="contact-action" type="button" data-opportunity-applications="${item.id}" data-opportunity-title="${escapeHtml(item.title || 'Вакансия')}">Отклики</button>
                <button class="contact-action" type="button" data-opportunity-delete="${item.id}">Удалить</button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    container.querySelectorAll('[data-opportunity-open]').forEach((button) => {
      button.addEventListener('click', () => {
        const id = Number(button.getAttribute('data-opportunity-open'));
        if (!id) return;
        const type = button.getAttribute('data-opportunity-type') || 'vacancy';
        window.location.href = `job.html?type=${encodeURIComponent(type)}&open=${id}`;
      });
    });

    container.querySelectorAll('[data-opportunity-edit]').forEach((button) => {
      button.addEventListener('click', () => {
        const id = Number(button.getAttribute('data-opportunity-edit'));
        if (!id) return;
        window.location.href = `vacansia.html?edit=${id}`;
      });
    });

    container.querySelectorAll('[data-opportunity-applications]').forEach((button) => {
      button.addEventListener('click', async () => {
        const id = Number(button.getAttribute('data-opportunity-applications'));
        const title = button.getAttribute('data-opportunity-title') || 'Вакансия';
        if (!id) return;

        try {
          const data = await authorizedGet(`/applications/employer/opportunity/${id}`);
          const items = Array.isArray(data.items) ? data.items : [];
          if (!items.length) {
            alert(`По вакансии "${title}" пока нет откликов.`);
            return;
          }
          const lines = items.slice(0, 10).map((item, idx) => (
            `${idx + 1}. ${item.seeker_name} (${item.seeker_email}) — ${item.status || 'pending'}`
          ));
          alert(`Отклики по вакансии "${title}":\n\n${lines.join('\n')}`);
        } catch (error) {
          alert(error instanceof Error ? error.message : 'Не удалось загрузить отклики.');
        }
      });
    });

    container.querySelectorAll('[data-opportunity-delete]').forEach((button) => {
      button.addEventListener('click', async () => {
        const id = Number(button.getAttribute('data-opportunity-delete'));
        if (!id) return;
        if (!confirm('Удалить эту вакансию? Действие необратимо.')) return;
        try {
          await authorizedJson(`/opportunities/${id}`, 'DELETE', {});
          await loadEmployerOpportunities();
          alert('Вакансия удалена.');
        } catch (error) {
          alert(error instanceof Error ? error.message : 'Не удалось удалить вакансию.');
        }
      });
    });

    window.lucide?.createIcons();
  } catch {
    container.innerHTML = '<div class="meta-item">Не удалось загрузить список вакансий.</div>';
  }
}

function fillEmployerProfile(me, dashboard) {
  const initials = (dashboard.company_name || me.display_name || me.email || 'E')
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  applyEmployerLabelsV2();
  setTextValue('profileName', dashboard.company_name || me.display_name || 'Профиль компании');
  setAvatar(initials);
  setInputValue('firstName', dashboard.company_name || '');
  setInputValue('lastName', dashboard.website || '');
  setInputValue('middleName', dashboard.inn || '');
  setInputValue('nickname', me.display_name || '');
  setInputValue('university', dashboard.verification_status || 'pending');
  setInputValue('faculty', dashboard.company_email || '');
  setInputValue('graduationYear', me.email || '');
  setInputValue('email', me.email || '');
  setInputValue('about', dashboard.verification_note || '');
  fillSkills(dashboard.skills || []);

  const statsWrap = document.querySelector('.profile-stats');
  if (statsWrap) statsWrap.style.display = 'none';
}

async function renderApplicationsForProfileV2() {
  const responsesBody = document.querySelector('#responsesTab tbody');
  if (!responsesBody || currentUser?.role !== 'seeker') return;

  let applications = [];
  try {
    const data = await authorizedGet('/applications/me');
    applications = Array.isArray(data.items) ? data.items : [];
  } catch {
    applications = [];
  }

  if (!applications.length) {
    responsesBody.innerHTML = '<tr><td colspan="4">Пока нет откликов.</td></tr>';
    return;
  }

  const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  const statusLabelMap = {
    pending: 'На рассмотрении',
    accepted: 'Принят',
    rejected: 'Отклонён',
    reserve: 'В резерве',
  };
  const statusClassMap = {
    pending: 'status-pending',
    accepted: 'status-active',
    rejected: 'status-rejected',
    reserve: 'status-pending',
  };

  responsesBody.innerHTML = applications.map((item) => {
    const date = item.created_at ? dateFormatter.format(new Date(item.created_at)) : '-';
    const status = String(item.status || 'pending').toLowerCase();
    const company = item.company_name || 'Компания';
    const title = item.opportunity_title || item.title || 'Вакансия';
    return `
      <tr>
        <td>${escapeHtml(company)}</td>
        <td>${escapeHtml(title)}</td>
        <td>${escapeHtml(date)}</td>
        <td><span class="status-badge ${statusClassMap[status] || 'status-pending'}">${statusLabelMap[status] || 'На рассмотрении'}</span></td>
      </tr>
    `;
  }).join('');
}

document.getElementById('avatarInput')?.addEventListener('change', function handleAvatarChange(event) {
  const file = event.target.files?.[0];
  if (!file) {
    return;
  }

  const reader = new FileReader();
  reader.onload = function onReaderLoad(loadEvent) {
    const avatar = document.querySelector('.profile-avatar');
    if (!avatar) {
      return;
    }

    avatar.innerHTML = `<img src="${loadEvent.target.result}" style="width: 100%; height: 100%; object-fit: cover;">`;
    const initials = document.getElementById('avatarInitials');
    if (initials) {
      initials.style.display = 'none';
    }
  };
  reader.readAsDataURL(file);
});

document.addEventListener('DOMContentLoaded', async () => {
  window.lucide?.createIcons();
  clearDemoProfileTemplate();
  hideUnusedProfileSections();
  hideProfileContactsSection();
  await initProfile();
  configureProfileHeaderByRole();
  if (currentUser?.role === 'employer') {
    enforceEmployerSidebar();
  } else if (currentUser?.role === 'curator') {
    enforceCuratorSidebar();
  }
  openRequestedTabFromUrl();
});

function syncSkillTagRemovalUiV2() {
  const skillsContainer = document.getElementById('skills');
  if (!skillsContainer) return;

  skillsContainer.querySelectorAll('.tag:not(.add-tag)').forEach((tag) => {
    tag.querySelectorAll('.skill-remove-btn').forEach((node) => node.remove());
    if (!editMode) return;

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'skill-remove-btn';
    removeBtn.setAttribute('data-remove-skill', '1');
    removeBtn.style.marginLeft = '8px';
    removeBtn.style.border = '0';
    removeBtn.style.background = 'transparent';
    removeBtn.style.color = 'inherit';
    removeBtn.style.cursor = 'pointer';
    removeBtn.textContent = 'x';
    tag.appendChild(removeBtn);
  });
}

const enableEditModeOriginal = enableEditMode;
enableEditMode = function enableEditModeV2(section) {
  enableEditModeOriginal(section);
  if (section === 'resume') {
    syncSkillTagRemovalUiV2();
  }
};

addSkill = function addSkillV2() {
  const newSkill = prompt('Введите название навыка:');
  if (!newSkill) return;

  const trimmed = newSkill.trim();
  if (!trimmed) return;

  const skillsContainer = document.getElementById('skills');
  const addTag = skillsContainer?.querySelector('.add-tag');
  if (!skillsContainer || !addTag) return;

  const newTag = document.createElement('span');
  newTag.className = 'tag';
  newTag.textContent = trimmed;
  skillsContainer.insertBefore(newTag, addTag);
  syncSkillTagRemovalUiV2();
  saveLocalProfileDraft();
  window.lucide?.createIcons();
};

fillSkills = function fillSkillsV2(skills) {
  const skillsContainer = document.getElementById('skills');
  if (!skillsContainer) return;

  const addTag = skillsContainer.querySelector('.add-tag');
  skillsContainer.querySelectorAll('.tag:not(.add-tag)').forEach((tag) => tag.remove());

  (skills || []).forEach((skill) => {
    const value = String(skill || '').trim();
    if (!value) return;
    const tag = document.createElement('span');
    tag.className = 'tag';
    tag.textContent = value;
    if (addTag) {
      skillsContainer.insertBefore(tag, addTag);
    } else {
      skillsContainer.appendChild(tag);
    }
  });

  syncSkillTagRemovalUiV2();
};

async function withdrawApplicationV2(applicationId) {
  await authorizedJson(`/applications/${applicationId}/withdraw`, 'POST', {});
  await renderApplicationsForProfileV2();
  alert('Отклик отозван.');
}

renderApplicationsForProfileV2 = async function renderApplicationsForProfileV2Override() {
  const responsesBody = document.querySelector('#responsesTab tbody');
  if (!responsesBody || currentUser?.role !== 'seeker') return;

  let applications = [];
  try {
    const data = await authorizedGet('/applications/me');
    applications = Array.isArray(data.items) ? data.items : [];
  } catch {
    applications = [];
  }

  if (!applications.length) {
    responsesBody.innerHTML = '<tr><td colspan="4">Пока нет откликов.</td></tr>';
    return;
  }

  const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  const statusLabelMap = {
    pending: 'На рассмотрении',
    accepted: 'Принят',
    rejected: 'Отклонен',
    reserve: 'В резерве',
    withdrawn: 'Отозван',
  };
  const statusClassMap = {
    pending: 'status-pending',
    accepted: 'status-active',
    rejected: 'status-rejected',
    reserve: 'status-pending',
    withdrawn: 'status-rejected',
  };

  responsesBody.innerHTML = applications.map((item) => {
    const date = item.created_at ? dateFormatter.format(new Date(item.created_at)) : '-';
    const status = String(item.status || 'pending').toLowerCase();
    const company = item.company_name || 'Компания';
    const title = item.opportunity_title || item.title || 'Вакансия';
    const canWithdraw = status === 'pending';
    const actionHtml = canWithdraw
      ? `<div style="margin-top:8px;"><button type="button" class="contact-action" data-withdraw-application="${item.id}">Отозвать</button></div>`
      : '';

    return `
      <tr>
        <td>${escapeHtml(company)}</td>
        <td>${escapeHtml(title)}</td>
        <td>${escapeHtml(date)}</td>
        <td>
          <span class="status-badge ${statusClassMap[status] || 'status-pending'}">${statusLabelMap[status] || 'На рассмотрении'}</span>
          ${actionHtml}
        </td>
      </tr>
    `;
  }).join('');
};

document.addEventListener('click', async (event) => {
  const curatorTabBtn = event.target.closest('[data-curator-tab]');
  if (curatorTabBtn) {
    curatorModerationState.activeTab = curatorTabBtn.getAttribute('data-curator-tab') || 'employers';
    renderCuratorModerationPanel();
    return;
  }

  const curatorCard = event.target.closest('.curator-card');
  const verifyBtn = event.target.closest('[data-curator-verify]');
  if (curatorCard && verifyBtn) {
    const employerId = Number(curatorCard.getAttribute('data-id'));
    const note = curatorCard.querySelector('[data-note-type="verification"]')?.value.trim() || '';
    if (!employerId) return;
    try {
      await authorizedJson(`/curators/employers/${employerId}/verification`, 'PATCH', {
        verification_status: verifyBtn.getAttribute('data-curator-verify'),
        verification_note: note,
      });
      await loadCuratorModerationData();
      alert('Статус верификации обновлен.');
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Не удалось обновить верификацию.');
    }
    return;
  }

  const moderateBtn = event.target.closest('[data-curator-moderate]');
  if (curatorCard && moderateBtn) {
    const entityId = Number(curatorCard.getAttribute('data-id'));
    const kind = curatorCard.getAttribute('data-kind') || '';
    const note = curatorCard.querySelector('[data-note-type="moderation"]')?.value.trim() || '';
    const endpointByKind = {
      employers: `/curators/profiles/employers/${entityId}/moderation`,
      seekers: `/curators/profiles/seekers/${entityId}/moderation`,
      opportunities: `/curators/opportunities/${entityId}/moderation`,
    };
    const endpoint = endpointByKind[kind];
    if (!entityId || !endpoint) return;
    try {
      await authorizedJson(endpoint, 'PATCH', {
        moderation_status: moderateBtn.getAttribute('data-curator-moderate'),
        moderation_note: note,
      });
      await loadCuratorModerationData();
      alert('Статус модерации обновлен.');
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Не удалось обновить модерацию.');
    }
    return;
  }

  const removeSkillBtn = event.target.closest('[data-remove-skill]');
  if (removeSkillBtn) {
    if (!editMode) return;
    removeSkillBtn.closest('.tag')?.remove();
    saveLocalProfileDraft();
    return;
  }

  const withdrawBtn = event.target.closest('[data-withdraw-application]');
  if (withdrawBtn) {
    const applicationId = Number(withdrawBtn.getAttribute('data-withdraw-application'));
    if (!applicationId) return;
    if (!confirm('Отозвать этот отклик?')) return;
    try {
      await withdrawApplicationV2(applicationId);
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Не удалось отозвать отклик.');
    }
  }
});

document.addEventListener('submit', async (event) => {
  const form = event.target.closest('#curatorCreateForm');
  if (!form) {
    return;
  }

  event.preventDefault();
  if (!currentUser?.is_admin) {
    alert('Создавать кураторов может только администратор.');
    return;
  }

  const payload = {
    display_name: document.getElementById('curatorCreateName')?.value.trim() || '',
    email: document.getElementById('curatorCreateEmail')?.value.trim() || '',
    password: document.getElementById('curatorCreatePassword')?.value || '',
    password_confirmation: document.getElementById('curatorCreatePasswordConfirm')?.value || '',
  };

  try {
    await authorizedJson('/curators/create', 'POST', payload);
    form.reset();
    alert('Куратор создан.');
  } catch (error) {
    alert(error instanceof Error ? error.message : 'Не удалось создать куратора.');
  }
});

document.addEventListener('DOMContentLoaded', () => {
  syncSkillTagRemovalUiV2();
});
