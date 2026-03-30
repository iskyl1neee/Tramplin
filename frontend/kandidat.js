let candidates = [
  {
    id: 1,
    name: 'Александр Петров',
    role: 'Fullstack Developer',
    education: 'МГУ им. Ломоносова, ВМК, 4 курс',
    skills: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'Docker'],
    experience: 'middle',
    location: 'Москва',
    locationType: 'hybrid',
    about: 'Fullstack разработчик с опытом работы 2 года. Специализируюсь на React и Node.js. Участвовал в разработке 5 коммерческих проектов. Активно изучаю машинное обучение.',
    projects: [
      'E-commerce платформа (React + Node.js)',
      'Мобильное приложение для банка (React Native)',
      'Telegram бот для автоматизации (Python)'
    ],
    repos: [
      'github.com/alexdev/project1',
      'github.com/alexdev/project2'
    ],
    contacts: {
      email: 'alex@example.com',
      phone: '+7 (999) 123-45-67',
      telegram: '@alex_dev',
      github: 'github.com/alexdev'
    },
    avatar: 'А'
  },
  {
    id: 2,
    name: 'Мария Иванова',
    role: 'Frontend Developer',
    education: 'МГУ, ВМК, 3 курс',
    skills: ['React', 'TypeScript', 'Vue'],
    experience: 'junior',
    location: 'Москва',
    locationType: 'office',
    about: 'Фронтенд-разработчик с опытом работы над учебными проектами. Участвую в хакатонах.',
    projects: [
      'Интернет-магазин на React',
      'Админ-панель на Vue'
    ],
    repos: [
      'github.com/maria/frontend-shop'
    ],
    contacts: {
      email: 'maria@example.com',
      telegram: '@maria_dev'
    },
    avatar: 'М'
  },
  {
    id: 3,
    name: 'Дмитрий Соколов',
    role: 'Backend Developer',
    education: 'МФТИ, ФИВТ, выпускник 2024',
    skills: ['Python', 'Django', 'PostgreSQL'],
    experience: 'junior',
    location: 'Санкт-Петербург',
    locationType: 'remote',
    about: 'Выпускник МФТИ. Участвовал в разработке бэкенда для стартапа.',
    projects: [
      'API для мобильного приложения',
      'Сервис аналитики'
    ],
    repos: [
      'github.com/dmitry/backend-api'
    ],
    contacts: {
      email: 'dmitry@example.com',
      phone: '+7 (999) 456-78-90'
    },
    avatar: 'Д'
  },
  {
    id: 4,
    name: 'Елена Козлова',
    role: 'ML Engineer',
    education: 'МФТИ, ФПМИ, 2 курс магистратуры',
    skills: ['Python', 'PyTorch', 'TensorFlow', 'Scikit-learn'],
    experience: 'middle',
    location: 'Москва',
    locationType: 'hybrid',
    about: 'Магистрант МФТИ. Работала над проектами в области компьютерного зрения.',
    projects: [
      'Классификация изображений',
      'Нейросеть для генерации текста'
    ],
    repos: [
      'github.com/elena/ml-projects'
    ],
    contacts: {
      email: 'elena@example.com',
      telegram: '@elena_ml'
    },
    avatar: 'Е'
  },
  {
    id: 5,
    name: 'Иван Сидоров',
    role: 'iOS Developer',
    education: 'СПбГУ, ПМИ, 4 курс',
    skills: ['Swift', 'SwiftUI', 'UIKit'],
    experience: 'junior',
    location: 'Санкт-Петербург',
    locationType: 'office',
    about: 'Разрабатываю мобильные приложения под iOS. Участвовал в студенческой лаборатории.',
    projects: [
      'Приложение для трекинга привычек',
      'Клиент для социальной сети'
    ],
    repos: [
      'github.com/ivan/ios-app'
    ],
    contacts: {
      email: 'ivan@example.com'
    },
    avatar: 'И'
  },
  {
    id: 6,
    name: 'Ольга Смирнова',
    role: 'Java Developer',
    education: 'ИТМО, ФПИ, выпускник 2023',
    skills: ['Java', 'Spring', 'Hibernate', 'Kafka'],
    experience: 'middle',
    location: 'Москва',
    locationType: 'remote',
    about: 'Разработчик с опытом создания микросервисных приложений.',
    projects: [
      'Платформа для онлайн-курсов',
      'Сервис уведомлений'
    ],
    repos: [
      'github.com/olga/java-platform'
    ],
    contacts: {
      email: 'olga@example.com',
      linkedin: 'linkedin.com/in/olga'
    },
    avatar: 'О'
  }
];

let currentLanguage = 'ru';
let isLoggedIn = false;
let currentCandidateId = null;

let filters = {
  skills: [],
  experience: []
};

function getStoredToken() {
  return localStorage.getItem('tramplin_token') || sessionStorage.getItem('tramplin_token');
}

function getStoredUser() {
  const raw = localStorage.getItem('tramplin_user') || sessionStorage.getItem('tramplin_user');
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

async function ensureEmployerAccess() {
  const token = getStoredToken();
  if (!token) {
    alert(currentLanguage === 'ru' ? 'Войдите в аккаунт работодателя.' : 'Please sign in as employer.');
    window.location.href = 'index.html';
    return false;
  }

  const user = getStoredUser();
  if (!user || user.role !== 'employer') {
    alert(currentLanguage === 'ru' ? 'Поиск кандидатов доступен только работодателям.' : 'Candidate search is available only for employers.');
    window.location.href = 'index.html';
    return false;
  }

  return true;
}

async function loadCandidatesFromApi() {
  const token = getStoredToken();
  const response = await fetch('/applications/employer/candidates', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(typeof payload.detail === 'string' ? payload.detail : 'Не удалось загрузить кандидатов.');
  }

  const items = Array.isArray(payload.items) ? payload.items : [];
  const liveCandidates = items.map((item) => {
    const skills = Array.isArray(item.skills) ? item.skills : [];
    const education = [item.university, item.faculty, item.course].filter(Boolean).join(', ');
    return {
      id: item.user_id,
      name: item.display_name || item.email || `User ${item.user_id}`,
      role: item.headline || 'Кандидат',
      education: education || 'Без данных',
      skills,
      experience: item.experience || 'junior',
      location: item.location || 'Не указано',
      locationType: item.location_type || 'remote',
      about: item.about || `Откликов: ${item.applications_count}. Последний отклик: ${item.last_applied_at || 'нет данных'}`,
      projects: Array.isArray(item.projects) ? item.projects : [],
      repos: Array.isArray(item.repos) ? item.repos : [],
      contacts: {
        email: item.email || '',
        phone: item.phone || '',
        telegram: item.telegram || '',
        github: item.github || '',
      },
      isContactsVisible: Boolean(item.is_contacts_visible ?? true),
      applicationsCount: Number(item.applications_count || 0),
      lastAppliedAt: item.last_applied_at || '',
      avatar: (item.display_name || item.email || 'U')[0].toUpperCase(),
    };
  });

  if (liveCandidates.length) {
    candidates = liveCandidates;
  }
}

window.openModal = function(modalId) {
  document.getElementById(modalId).classList.add('active');
  document.body.classList.add('modal-open');
};

window.closeModal = function(modalId) {
  document.getElementById(modalId).classList.remove('active');
  document.body.classList.remove('modal-open');
};

window.switchLoginTab = function(tab) {
  const emailTab = document.getElementById('loginEmailTab');
  const phoneTab = document.getElementById('loginPhoneTab');
  const emailContent = document.getElementById('loginEmailContent');
  const phoneContent = document.getElementById('loginPhoneContent');
  if (tab === 'email') {
    emailTab.classList.add('active');
    phoneTab.classList.remove('active');
    emailContent.classList.add('active');
    phoneContent.classList.remove('active');
  } else {
    phoneTab.classList.add('active');
    emailTab.classList.remove('active');
    phoneContent.classList.add('active');
    emailContent.classList.remove('active');
  }
};

window.handleLogin = function() {
  const email = document.getElementById('loginEmail').value;
  const phone = document.getElementById('loginPhone').value;
  const password = document.getElementById('loginPassword').value;
  if ((!email && !phone) || !password) {
    alert(currentLanguage === 'ru' ? 'Пожалуйста, заполните все поля' : 'Please fill in all fields');
    return;
  }
  isLoggedIn = true;
  updateAvatarForLoggedIn();
  alert(currentLanguage === 'ru' ? 'Вход выполнен успешно!' : 'Login successful!');
  closeModal('loginModal');
};

window.handleGoogleLogin = function() {
  alert(currentLanguage === 'ru' ? 'Вход через Google' : 'Google login');
  isLoggedIn = true;
  updateAvatarForLoggedIn();
  closeModal('loginModal');
};

window.handleGithubLogin = function() {
  alert(currentLanguage === 'ru' ? 'Вход через GitHub' : 'GitHub login');
  isLoggedIn = true;
  updateAvatarForLoggedIn();
  closeModal('loginModal');
};

function updateAvatarForLoggedIn() {
  const avatar = document.getElementById('userAvatar');
  avatar.classList.remove('guest');
  avatar.innerHTML = '';
  avatar.style.background = 'var(--accent-gradient)';
  avatar.style.fontSize = '18px';
  avatar.style.fontWeight = '600';
  avatar.style.color = 'white';
  avatar.textContent = 'U';
}

function updateAvatarForGuest() {
  const avatar = document.getElementById('userAvatar');
  avatar.classList.add('guest');
  avatar.innerHTML = '<i data-lucide="user" class="avatar-icon"></i>';
  avatar.style.background = '';
  avatar.style.fontSize = '';
  avatar.style.fontWeight = '';
  avatar.style.color = '';
  avatar.textContent = '';
  if (window.lucide) lucide.createIcons();
}

function handleLogout() {
  isLoggedIn = false;
  updateAvatarForGuest();
  alert(currentLanguage === 'ru' ? 'Вы вышли из аккаунта' : 'You have been logged out');
}

function applyFiltersToData(data) {
  return data.filter(candidate => {
    if (filters.skills.length > 0) {
      const hasSkill = candidate.skills.some(skill =>
        filters.skills.some(filterSkill => skill.toLowerCase().includes(filterSkill.toLowerCase()))
      );
      if (!hasSkill) return false;
    }

    if (filters.experience.length > 0 && !filters.experience.includes(candidate.experience)) return false;

    return true;
  });
}

function renderCandidates() {
  const grid = document.getElementById('candidatesGrid');
  const filtered = applyFiltersToData(candidates);
  document.getElementById('resultsCount').textContent = filtered.length + (currentLanguage === 'ru' ? ' результатов' : ' results');

  if (filtered.length === 0) {
    grid.innerHTML = '<div class="no-results">Ничего не найдено</div>';
    return;
  }

  grid.innerHTML = filtered.map(candidate => `
    <div class="candidate-card" data-id="${candidate.id}">
      <div class="candidate-avatar">${candidate.avatar}</div>
      <div class="candidate-info">
        <div class="candidate-card-top">
          <div>
            <h3>${candidate.name}</h3>
            <div class="education">${candidate.location}</div>
          </div>
          <span class="candidate-badge">${currentLanguage === 'ru' ? 'Кандидат' : 'Candidate'}</span>
        </div>
        <div class="role">${candidate.role}</div>
        <p class="candidate-summary">${candidate.about || (currentLanguage === 'ru' ? 'Описание пока не добавлено.' : 'No description yet.')}</p>
        <div class="education">${candidate.education}</div>
        <div class="candidate-meta">
          <span>${candidate.experience}</span>
          <span>${candidate.applicationsCount ? (currentLanguage === 'ru' ? `Откликов: ${candidate.applicationsCount}` : `Applications: ${candidate.applicationsCount}`) : (currentLanguage === 'ru' ? 'Готов к общению' : 'Open to chat')}</span>
        </div>
        <div class="candidate-skills">
          ${candidate.skills.slice(0, 5).map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
          ${candidate.skills.length > 5 ? `<span class="skill-tag">+${candidate.skills.length - 5}</span>` : ''}
        </div>
        <div class="candidate-card-actions">
          <button class="submit-btn candidate-contact-btn" type="button" data-chat-start="${candidate.id}">
            ${currentLanguage === 'ru' ? 'Написать кандидату' : 'Message candidate'}
          </button>
        </div>
      </div>
    </div>
  `).join('');

  document.querySelectorAll('.candidate-card').forEach(card => {
    card.addEventListener('click', (event) => {
      if (event.target.closest('[data-chat-start]')) {
        return;
      }
      const id = parseInt(card.getAttribute('data-id'));
      openCandidateModal(id);
    });
  });

  document.querySelectorAll('[data-chat-start]').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      const candidateId = Number(button.getAttribute('data-chat-start'));
      startChatWithCandidate(candidateId);
    });
  });
}

function openCandidateModal(candidateId) {
  const candidate = candidates.find(c => c.id === candidateId);
  if (!candidate) return;

  document.getElementById('candidateName').textContent = candidate.name;
  document.getElementById('candidateRole').textContent = candidate.role;

  const body = document.getElementById('candidateDetailBody');
  body.innerHTML = `
    <div class="candidate-detail-section">
      <h3><i data-lucide="user"></i> О себе</h3>
      <p>${candidate.about}</p>
    </div>

    <div class="candidate-detail-section">
      <h3><i data-lucide="building"></i> Образование</h3>
      <p>${candidate.education}</p>
    </div>

    <div class="candidate-detail-section">
      <h3><i data-lucide="code"></i> Навыки</h3>
      <div class="detail-skills">
        ${candidate.skills.map(skill => `<span class="detail-skill">${skill}</span>`).join('')}
      </div>
    </div>

    <div class="candidate-detail-section">
      <h3><i data-lucide="briefcase"></i> Проекты</h3>
      <ul>
        ${candidate.projects.map(proj => `<li><i data-lucide="file-text"></i> ${proj}</li>`).join('')}
      </ul>
    </div>

    <div class="candidate-detail-section">
      <h3><i data-lucide="github"></i> Репозитории</h3>
      <ul>
        ${candidate.repos.map(repo => `<li><i data-lucide="github"></i> <a href="https://${repo}" target="_blank" style="color: var(--accent-primary);">${repo}</a></li>`).join('')}
      </ul>
    </div>

    <div class="candidate-detail-section">
      <h3><i data-lucide="mail"></i> Контакты</h3>
      <ul>
        ${candidate.contacts.email ? `<li><i data-lucide="mail"></i> ${candidate.contacts.email}</li>` : ''}
        ${candidate.contacts.phone ? `<li><i data-lucide="phone"></i> ${candidate.contacts.phone}</li>` : ''}
        ${candidate.contacts.telegram ? `<li><i data-lucide="send"></i> ${candidate.contacts.telegram}</li>` : ''}
        ${candidate.contacts.github ? `<li><i data-lucide="github"></i> ${candidate.contacts.github}</li>` : ''}
        ${candidate.contacts.linkedin ? `<li><i data-lucide="linkedin"></i> ${candidate.contacts.linkedin}</li>` : ''}
      </ul>
    </div>

    <div class="candidate-detail-section">
      <h3><i data-lucide="message-circle"></i> Взаимодействие</h3>
      <p>${candidate.lastAppliedAt ? `Последний отклик: ${candidate.lastAppliedAt}` : 'Кандидат доступен для связи через чат платформы.'}</p>
      <button class="submit-btn" type="button" onclick="startChatWithCandidate(${candidate.id})">Написать кандидату</button>
    </div>
  `;

  if (window.lucide) lucide.createIcons();
  openModal('candidateModal');
}

window.startChatWithCandidate = async function(candidateId) {
  const candidate = candidates.find((item) => item.id === candidateId);
  if (!candidate) return;

  if (!getStoredToken()) {
    openModal('loginModal');
    return;
  }

  if (typeof window.startHireChatWithIdentity !== 'function') {
    alert(currentLanguage === 'ru' ? 'Чат пока недоступен.' : 'Chat is unavailable.');
    return;
  }

  try {
    await window.startHireChatWithIdentity(
      candidate.contacts.email,
      currentLanguage === 'ru'
        ? `Здравствуйте! Хочу обсудить вашу кандидатуру на платформе Трамплин.`
        : `Hello! I would like to discuss your candidate profile on Tramplin.`
    );
  } catch (error) {
    alert(error instanceof Error ? error.message : 'Не удалось открыть чат.');
  }
};

function openCandidateModal(candidateId) {
  const candidate = candidates.find((item) => item.id === candidateId);
  if (!candidate) return;

  document.getElementById('candidateName').textContent = candidate.name;
  document.getElementById('candidateRole').textContent = candidate.role;

  const body = document.getElementById('candidateDetailBody');
  const contactsHtml = candidate.isContactsVisible === false
    ? '<p>Контакты скрыты пользователем. Для связи используйте кнопку ниже.</p>'
    : `
      <ul>
        ${candidate.contacts.email ? `<li><i data-lucide="mail"></i> ${candidate.contacts.email}</li>` : ''}
        ${candidate.contacts.phone ? `<li><i data-lucide="phone"></i> ${candidate.contacts.phone}</li>` : ''}
        ${candidate.contacts.telegram ? `<li><i data-lucide="send"></i> ${candidate.contacts.telegram}</li>` : ''}
        ${candidate.contacts.github ? `<li><i data-lucide="github"></i> ${candidate.contacts.github}</li>` : ''}
        ${candidate.contacts.linkedin ? `<li><i data-lucide="linkedin"></i> ${candidate.contacts.linkedin}</li>` : ''}
      </ul>
    `;

  body.innerHTML = `
    <div class="candidate-detail-section">
      <h3><i data-lucide="user"></i> О себе</h3>
      <p>${candidate.about || 'Описание не указано.'}</p>
    </div>

    <div class="candidate-detail-section">
      <h3><i data-lucide="building"></i> Образование</h3>
      <p>${candidate.education || 'Не указано'}</p>
    </div>

    <div class="candidate-detail-section">
      <h3><i data-lucide="code"></i> Навыки</h3>
      <div class="detail-skills">
        ${(candidate.skills || []).map((skill) => `<span class="detail-skill">${skill}</span>`).join('')}
      </div>
    </div>

    <div class="candidate-detail-section">
      <h3><i data-lucide="briefcase"></i> Проекты</h3>
      <ul>
        ${(candidate.projects || []).map((project) => `<li><i data-lucide="file-text"></i> ${project}</li>`).join('') || '<li>Пока не добавлены.</li>'}
      </ul>
    </div>

    <div class="candidate-detail-section">
      <h3><i data-lucide="github"></i> Репозитории</h3>
      <ul>
        ${(candidate.repos || []).map((repo) => `<li><i data-lucide="github"></i> <a href="https://${repo}" target="_blank" style="color: var(--accent-primary);">${repo}</a></li>`).join('') || '<li>Пока не добавлены.</li>'}
      </ul>
    </div>

    <div class="candidate-detail-section">
      <h3><i data-lucide="mail"></i> Контакты</h3>
      ${contactsHtml}
    </div>

    <div class="candidate-detail-section">
      <h3><i data-lucide="message-circle"></i> Взаимодействие</h3>
      <p>${candidate.lastAppliedAt ? `Последний отклик: ${candidate.lastAppliedAt}` : 'Кандидат доступен для связи через чат платформы.'}</p>
      <button class="submit-btn" type="button" onclick="startChatWithCandidate(${candidate.id})">Написать кандидату</button>
    </div>
  `;

  if (window.lucide) lucide.createIcons();
  openModal('candidateModal');
}

function updateLanguage(lang) {
  currentLanguage = lang;
  document.getElementById('navHome').textContent = lang === 'ru' ? 'На главную' : 'Home';
  document.getElementById('chatText').textContent = lang === 'ru' ? 'Чат соискателей' : 'Chat';
  document.getElementById('loginBtn').textContent = lang === 'ru' ? 'Войти' : 'Login';
  document.getElementById('filtersTitle').textContent = lang === 'ru' ? 'Фильтры' : 'Filters';
  document.getElementById('programmingLanguages').textContent = lang === 'ru' ? 'Навыки' : 'Skills';
  document.getElementById('experienceLevel').textContent = lang === 'ru' ? 'Опыт работы' : 'Experience';
  document.getElementById('noExpLabel').textContent = lang === 'ru' ? 'Нет опыта' : 'No experience';
  document.getElementById('juniorLabel').textContent = lang === 'ru' ? 'Junior' : 'Junior';
  document.getElementById('middleLabel').textContent = lang === 'ru' ? 'Middle' : 'Middle';
  document.getElementById('seniorLabel').textContent = lang === 'ru' ? 'Senior' : 'Senior';
  document.getElementById('clearFilters').textContent = lang === 'ru' ? 'Сбросить фильтры' : 'Clear filters';
  document.getElementById('candidatesTitle').textContent = lang === 'ru' ? 'Кандидаты' : 'Candidates';
  renderCandidates();
}

document.addEventListener('DOMContentLoaded', async () => {
  const allowed = await ensureEmployerAccess();
  if (!allowed) {
    return;
  }

  try {
    await loadCandidatesFromApi();
  } catch (error) {
    alert(error instanceof Error ? error.message : 'Не удалось загрузить кандидатов.');
  }

  renderCandidates();

  document.querySelectorAll('#skillsTags .filter-tag').forEach(tag => {
    tag.addEventListener('click', function() {
      this.classList.toggle('active');
      const skill = this.dataset.skill;
      if (this.classList.contains('active')) {
        filters.skills.push(skill);
      } else {
        filters.skills = filters.skills.filter(s => s !== skill);
      }
      renderCandidates();
    });
  });

  document.getElementById('noExp').addEventListener('change', e => {
    if (e.target.checked) filters.experience.push('noexp');
    else filters.experience = filters.experience.filter(exp => exp !== 'noexp');
    renderCandidates();
  });
  document.getElementById('junior').addEventListener('change', e => {
    if (e.target.checked) filters.experience.push('junior');
    else filters.experience = filters.experience.filter(exp => exp !== 'junior');
    renderCandidates();
  });
  document.getElementById('middle').addEventListener('change', e => {
    if (e.target.checked) filters.experience.push('middle');
    else filters.experience = filters.experience.filter(exp => exp !== 'middle');
    renderCandidates();
  });
  document.getElementById('senior').addEventListener('change', e => {
    if (e.target.checked) filters.experience.push('senior');
    else filters.experience = filters.experience.filter(exp => exp !== 'senior');
    renderCandidates();
  });

  document.getElementById('clearFilters').addEventListener('click', () => {
    document.getElementById('noExp').checked = false;
    document.getElementById('junior').checked = false;
    document.getElementById('middle').checked = false;
    document.getElementById('senior').checked = false;
    document.querySelectorAll('#skillsTags .filter-tag').forEach(tag => tag.classList.remove('active'));
    filters = { skills: [], experience: [] };
    renderCandidates();
  });

  document.getElementById('langRu').addEventListener('click', () => {
    document.getElementById('langRu').classList.add('active');
    document.getElementById('langEn').classList.remove('active');
    updateLanguage('ru');
  });
  document.getElementById('langEn').addEventListener('click', () => {
    document.getElementById('langEn').classList.add('active');
    document.getElementById('langRu').classList.remove('active');
    updateLanguage('en');
  });

  document.getElementById('chatButton').addEventListener('click', () => {
    window.dispatchEvent(new CustomEvent('tramplin:open-chat-widget'));
  });

  document.getElementById('loginBtn').addEventListener('click', () => openModal('loginModal'));

  const avatar = document.getElementById('userAvatar');
  const dropdown = document.getElementById('userDropdown');
  avatar.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.classList.toggle('active');
  });
  document.addEventListener('click', () => dropdown.classList.remove('active'));
  dropdown.addEventListener('click', e => e.stopPropagation());

  document.getElementById('profileMenuItem').addEventListener('click', () => {
    window.location.href = 'profile.html';
  });
  document.getElementById('settingsMenuItem').addEventListener('click', () => {
    window.location.href = 'profile.html?tab=settings';
  });
  document.getElementById('logoutMenuItem').addEventListener('click', () => { handleLogout(); dropdown.classList.remove('active'); });

  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', function(e) {
      if (e.target === this) {
        closeModal(this.id);
      }
    });
  });

  updateAvatarForGuest();

  const requestedCandidateId = Number(new URLSearchParams(window.location.search).get('candidate') || 0);
  if (requestedCandidateId) {
    openCandidateModal(requestedCandidateId);
  }
});
