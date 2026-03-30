let currentLanguage = 'ru';
let isLoggedIn = false;
let logoBase64 = null;

const OPPORTUNITY_FORM_CONFIG = {
  vacancy: {
    pageTitle: 'Разместить вакансию',
    pageSubtitle: 'Заполните форму, чтобы опубликовать вакансию для тысяч соискателей',
    titleLabel: 'Название вакансии *',
    titlePlaceholder: 'Например: Frontend Developer (React)',
    locationLabel: 'Город *',
    locationPlaceholder: 'Москва, Санкт-Петербург, Удалённо',
    workTypeLabel: 'Тип занятости *',
    descriptionLabel: 'Описание *',
    descriptionPlaceholder: 'Опишите обязанности, проект, команду, технологии...',
    requirementsLabel: 'Требования *',
    requirementsPlaceholder: 'Перечислите требования к кандидату (навыки, опыт, образование...)',
    conditionsLabel: 'Условия работы',
    conditionsPlaceholder: 'Оформление, график, бонусы, соцпакет...',
    salaryVisible: true,
    previewTitleFallback: 'Название вакансии',
    submitText: 'Опубликовать вакансию',
    successText: 'Вакансия опубликована.',
    errorText: 'Не удалось опубликовать вакансию.',
  },
  internship: {
    pageTitle: 'Разместить стажировку',
    pageSubtitle: 'Заполните форму, чтобы опубликовать стажировку для студентов и начинающих специалистов',
    titleLabel: 'Название стажировки *',
    titlePlaceholder: 'Например: Backend Intern (Python)',
    locationLabel: 'Город *',
    locationPlaceholder: 'Москва, Казань, Удалённо',
    workTypeLabel: 'Формат участия *',
    descriptionLabel: 'Описание программы *',
    descriptionPlaceholder: 'Опишите задачи стажировки, команду, чему научится участник...',
    requirementsLabel: 'Требования к участнику *',
    requirementsPlaceholder: 'Перечислите базовые навыки, уровень подготовки, ожидания...',
    conditionsLabel: 'Условия стажировки',
    conditionsPlaceholder: 'Срок, график, наставник, возможность оффера...',
    salaryVisible: true,
    previewTitleFallback: 'Название стажировки',
    submitText: 'Опубликовать стажировку',
    successText: 'Стажировка опубликована.',
    errorText: 'Не удалось опубликовать стажировку.',
  },
  mentorship: {
    pageTitle: 'Разместить менторскую программу',
    pageSubtitle: 'Заполните форму, чтобы опубликовать менторскую программу в стилистике основной платформы',
    titleLabel: 'Название программы *',
    titlePlaceholder: 'Например: Mentorship: Frontend Growth',
    locationLabel: 'Город или формат *',
    locationPlaceholder: 'Москва, Онлайн, Удалённо',
    workTypeLabel: 'Формат участия *',
    descriptionLabel: 'Описание программы *',
    descriptionPlaceholder: 'Опишите, что получит участник, кто ментор, как построена программа...',
    requirementsLabel: 'Кому подойдет *',
    requirementsPlaceholder: 'Укажите входной уровень, навыки и ожидания от участника...',
    conditionsLabel: 'Условия участия',
    conditionsPlaceholder: 'Длительность, расписание, количество встреч, формат обратной связи...',
    salaryVisible: false,
    previewTitleFallback: 'Название программы',
    submitText: 'Опубликовать программу',
    successText: 'Менторская программа опубликована.',
    errorText: 'Не удалось опубликовать менторскую программу.',
  },
  career_event: {
    pageTitle: 'Разместить карьерное мероприятие',
    pageSubtitle: 'Заполните форму, чтобы опубликовать карьерное мероприятие в общем каталоге возможностей',
    titleLabel: 'Название мероприятия *',
    titlePlaceholder: 'Например: Career Day: Frontend Start',
    locationLabel: 'Город или площадка *',
    locationPlaceholder: 'Москва, Онлайн, Санкт-Петербург',
    workTypeLabel: 'Формат проведения *',
    descriptionLabel: 'Описание мероприятия *',
    descriptionPlaceholder: 'Опишите программу, активности, спикеров и пользу для участников...',
    requirementsLabel: 'Кому подойдет *',
    requirementsPlaceholder: 'Укажите, для каких студентов и выпускников предназначено мероприятие...',
    conditionsLabel: 'Условия участия',
    conditionsPlaceholder: 'Дата, регистрация, формат посещения, дополнительные материалы...',
    salaryVisible: false,
    previewTitleFallback: 'Название мероприятия',
    submitText: 'Опубликовать мероприятие',
    successText: 'Карьерное мероприятие опубликовано.',
    errorText: 'Не удалось опубликовать карьерное мероприятие.',
  },
};

function getSelectedOpportunityType() {
  return document.getElementById('opportunityType')?.value || 'vacancy';
}

function getOpportunityFormConfig() {
  return OPPORTUNITY_FORM_CONFIG[getSelectedOpportunityType()] || OPPORTUNITY_FORM_CONFIG.vacancy;
}

function refreshOpportunityFormUi() {
  const config = getOpportunityFormConfig();
  const pageTitle = document.getElementById('formPageTitle');
  const pageSubtitle = document.getElementById('formPageSubtitle');
  const titleLabel = document.getElementById('titleLabel');
  const titleInput = document.getElementById('title');
  const locationLabel = document.getElementById('locationLabel');
  const locationInput = document.getElementById('location');
  const workTypeLabel = document.getElementById('workTypeLabel');
  const descriptionLabel = document.getElementById('descriptionLabel');
  const descriptionInput = document.getElementById('description');
  const requirementsLabel = document.getElementById('requirementsLabel');
  const requirementsInput = document.getElementById('requirements');
  const conditionsLabel = document.getElementById('conditionsLabel');
  const conditionsInput = document.getElementById('conditions');
  const salarySection = document.getElementById('salarySection');
  const submitButton = document.getElementById('submitOpportunityBtn');

  if (pageTitle) pageTitle.textContent = config.pageTitle;
  if (pageSubtitle) pageSubtitle.textContent = config.pageSubtitle;
  if (titleLabel) titleLabel.textContent = config.titleLabel;
  if (titleInput) titleInput.placeholder = config.titlePlaceholder;
  if (locationLabel) locationLabel.textContent = config.locationLabel;
  if (locationInput) locationInput.placeholder = config.locationPlaceholder;
  if (workTypeLabel) workTypeLabel.textContent = config.workTypeLabel;
  if (descriptionLabel) descriptionLabel.textContent = config.descriptionLabel;
  if (descriptionInput) descriptionInput.placeholder = config.descriptionPlaceholder;
  if (requirementsLabel) requirementsLabel.textContent = config.requirementsLabel;
  if (requirementsInput) requirementsInput.placeholder = config.requirementsPlaceholder;
  if (conditionsLabel) conditionsLabel.textContent = config.conditionsLabel;
  if (conditionsInput) conditionsInput.placeholder = config.conditionsPlaceholder;
  if (salarySection) salarySection.style.display = config.salaryVisible ? '' : 'none';
  if (submitButton) submitButton.textContent = config.submitText;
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

function addSkill(skill) {
  const container = document.getElementById('skillsTags');
  const tag = document.createElement('span');
  tag.className = 'skill-tag';
  tag.innerHTML = `${skill} <i data-lucide="x" onclick="this.parentElement.remove()"></i>`;
  container.appendChild(tag);
  if (window.lucide) lucide.createIcons();
}

function updateSkillsFromInput() {
  const input = document.getElementById('skillsInput');
  const skills = input.value.split(',').map(s => s.trim()).filter(s => s);
  const container = document.getElementById('skillsTags');
  container.innerHTML = '';
  skills.forEach(skill => addSkill(skill));
}

document.getElementById('logoFile').addEventListener('change', function(e) {
  const file = e.target.files[0];
  if (file && file.type.match('image.*')) {
    const reader = new FileReader();
    reader.onload = function(ev) {
      logoBase64 = ev.target.result;
      const preview = document.getElementById('logoPreview');
      preview.innerHTML = `<img src="${logoBase64}" alt="logo">`;
    };
    reader.readAsDataURL(file);
  }
});

document.getElementById('previewBtn').addEventListener('click', function() {
  const config = getOpportunityFormConfig();
  const opportunityType = getSelectedOpportunityType();
  const title = document.getElementById('title').value;
  const company = document.getElementById('company').value;
  const location = document.getElementById('location').value;
  const workType = document.getElementById('workType').options[document.getElementById('workType').selectedIndex].text;
  const salaryMin = document.getElementById('salaryMin').value;
  const salaryMax = document.getElementById('salaryMax').value;
  const currency = document.getElementById('currency').value;
  const description = document.getElementById('description').value;
  const requirements = document.getElementById('requirements').value;
  const conditions = document.getElementById('conditions').value;
  const contactPerson = document.getElementById('contactPerson').value;
  const contactEmail = document.getElementById('contactEmail').value;

  const skills = Array.from(document.querySelectorAll('#skillsTags .skill-tag')).map(tag => tag.innerText.replace(/[×x]$/, '').trim());

  let salaryHtml = '';
  if (config.salaryVisible && (salaryMin || salaryMax)) {
    salaryHtml = `<p><strong>Зарплата:</strong> ${salaryMin ? salaryMin : ''} ${salaryMax ? '— ' + salaryMax : ''} ${currency}</p>`;
  }
  let skillsHtml = '';
  if (skills.length) {
    skillsHtml = `<div class="preview-tags">${skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}</div>`;
  }

  const previewHtml = `
    <div class="preview-vacancy">
      <div class="preview-header">
        <div class="preview-logo">
          ${logoBase64 ? `<img src="${logoBase64}" alt="logo">` : '<i data-lucide="building-2"></i>'}
        </div>
        <div class="preview-title">
          <h2>${title || config.previewTitleFallback}</h2>
          <p>${company || 'Компания'} • ${location || 'Город'} • ${workType}</p>
        </div>
      </div>

      ${salaryHtml ? `<div class="preview-section">${salaryHtml}</div>` : ''}

      <div class="preview-section">
        <h3><i data-lucide="file-text"></i> Описание</h3>
        <p>${description || 'Не указано'}</p>
      </div>

      <div class="preview-section">
        <h3><i data-lucide="check-circle"></i> ${opportunityType === 'career_event' ? 'Для кого мероприятие' : 'Требования'}</h3>
        <p>${requirements || 'Не указано'}</p>
      </div>

      ${conditions ? `
      <div class="preview-section">
        <h3><i data-lucide="star"></i> ${opportunityType === 'career_event' ? 'Условия участия' : 'Условия работы'}</h3>
        <p>${conditions}</p>
      </div>
      ` : ''}

      ${skillsHtml ? `
      <div class="preview-section">
        <h3><i data-lucide="code"></i> Ключевые навыки</h3>
        ${skillsHtml}
      </div>
      ` : ''}

      <div class="preview-section">
        <h3><i data-lucide="mail"></i> Контакты</h3>
        <p>${contactPerson ? `Контактное лицо: ${contactPerson}<br>` : ''}Email для откликов: ${contactEmail || 'не указан'}</p>
      </div>
    </div>
  `;

  document.getElementById('previewContent').innerHTML = previewHtml;
  if (window.lucide) lucide.createIcons();
  openModal('previewModal');
});

document.getElementById('vacancyForm').addEventListener('submit', async function(e) {
  e.preventDefault();
  return;

  const required = ['title', 'company', 'location', 'description', 'requirements', 'contactEmail'];
  let valid = true;
  required.forEach(id => {
    const el = document.getElementById(id);
    if (!el.value.trim()) {
      el.classList.add('error');
      valid = false;
    } else {
      el.classList.remove('error');
    }
  });

  if (!valid) {
    alert(currentLanguage === 'ru' ? 'Пожалуйста, заполните все обязательные поля' : 'Please fill all required fields');
    return;
  }

  const vacancyData = {
    title: document.getElementById('title').value,
    company: document.getElementById('company').value,
    location: document.getElementById('location').value,
    workType: document.getElementById('workType').value,
    salaryMin: document.getElementById('salaryMin').value,
    salaryMax: document.getElementById('salaryMax').value,
    currency: document.getElementById('currency').value,
    description: document.getElementById('description').value,
    requirements: document.getElementById('requirements').value,
    conditions: document.getElementById('conditions').value,
    skills: Array.from(document.querySelectorAll('#skillsTags .skill-tag')).map(tag => tag.innerText.replace(/[×x]$/, '').trim()),
    contactPerson: document.getElementById('contactPerson').value,
    contactEmail: document.getElementById('contactEmail').value,
    logo: logoBase64,
    date: new Date().toISOString()
  };

  const token = getStoredToken();
  const user = getStoredUser();
  if (!token || !user) {
    alert(currentLanguage === 'ru' ? 'Сначала войдите в аккаунт.' : 'Please sign in first.');
    return;
  }
  if (user.role !== 'employer') {
    alert(currentLanguage === 'ru' ? 'Размещать вакансии может только работодатель.' : 'Only employers can post vacancies.');
    return;
  }

  const salary = (vacancyData.salaryMin || vacancyData.salaryMax)
    ? `${vacancyData.salaryMin || 0}-${vacancyData.salaryMax || vacancyData.salaryMin || 0}`
    : '';

  const payload = {
    title: vacancyData.title,
    salary,
    fullDesc: vacancyData.description,
    requirements: vacancyData.requirements.split('\n').map((x) => x.trim()).filter(Boolean),
    conditions: vacancyData.conditions.split('\n').map((x) => x.trim()).filter(Boolean),
    tags: vacancyData.skills,
    type: 'vacancy',
    location: vacancyData.location,
    locationType: vacancyData.workType,
    experience: 'junior',
    coords: null,
    status: 'active',
  };

  let publishResponse;
  try {
    publishResponse = await fetch('/opportunities', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });
  } catch {
    alert(currentLanguage === 'ru' ? 'Не удалось опубликовать вакансию.' : 'Failed to publish vacancy.');
    return;
  }

  alert(currentLanguage === 'ru' ? 'Вакансия успешно опубликована!' : 'Vacancy published successfully!');
  this.reset();
  document.getElementById('skillsTags').innerHTML = '';
  document.getElementById('logoPreview').innerHTML = '<i data-lucide="building-2"></i>';
  logoBase64 = null;
});

document.getElementById('skillsInput').addEventListener('blur', function() {
  if (this.value.trim()) {
    updateSkillsFromInput();
    this.value = '';
  }
});
document.getElementById('skillsInput').addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    e.preventDefault();
    if (this.value.trim()) {
      updateSkillsFromInput();
      this.value = '';
    }
  }
});

document.getElementById('langRu').addEventListener('click', () => {
  document.getElementById('langRu').classList.add('active');
  document.getElementById('langEn').classList.remove('active');
  currentLanguage = 'ru';
});
document.getElementById('langEn').addEventListener('click', () => {
  document.getElementById('langEn').classList.add('active');
  document.getElementById('langRu').classList.remove('active');
  currentLanguage = 'en';
});

document.getElementById('chatButton').addEventListener('click', () => {
  alert(currentLanguage === 'ru' ? 'Чат соискателей откроется позже' : 'Chat will be available soon');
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
  window.location.href = 'профиль.html';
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

const style = document.createElement('style');
style.textContent = `
  .error {
    border-color: var(--danger) !important;
    box-shadow: 0 0 0 2px rgba(239, 68, 68, 0.2);
  }
`;
document.head.appendChild(style);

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

function extractApiErrorMessage(data, fallback) {
  if (!data) return fallback;
  if (typeof data.detail === 'string' && data.detail.trim()) {
    if (data.detail.includes('at least 10 characters')) {
      return currentLanguage === 'ru'
        ? 'Описание вакансии должно содержать минимум 10 символов.'
        : 'The vacancy description must contain at least 10 characters.';
    }
    return data.detail;
  }
  if (Array.isArray(data.detail) && data.detail.length > 0) {
    const first = data.detail[0];
    if (typeof first === 'string' && first.trim()) {
      return first;
    }
    if (first && typeof first.msg === 'string' && first.msg.trim()) {
      if (first.msg.includes('at least 10 characters')) {
        return currentLanguage === 'ru'
          ? 'Описание вакансии должно содержать минимум 10 символов.'
          : 'The vacancy description must contain at least 10 characters.';
      }
      return first.msg;
    }
  }
  if (typeof data.message === 'string' && data.message.trim()) {
    return data.message;
  }
  return fallback;
}

function parsePipeRows(rawValue) {
  return String(rawValue || '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => line.split('|').map((item) => item.trim()));
}

function parseInfoResources(rawValue) {
  return parsePipeRows(rawValue)
    .filter((parts) => parts.length >= 3)
    .map(([resourceType, title, url]) => ({ resourceType, title, url }));
}

function parseOrganizerContacts(rawValue) {
  return parsePipeRows(rawValue)
    .filter((parts) => parts.length >= 3)
    .map(([contactType, label, value]) => ({ contactType, label, value }));
}

function parseMediaContent(rawValue) {
  return parsePipeRows(rawValue)
    .filter((parts) => parts.length >= 3)
    .map(([kind, title, url, primary]) => ({
      kind,
      title,
      url,
      isPrimary: String(primary || '').toLowerCase() === 'primary' || String(primary || '').toLowerCase() === 'true',
    }));
}

function parseStructuredTags(rawValue) {
  return parsePipeRows(rawValue)
    .filter((parts) => parts.length >= 2)
    .map(([category, name, priority]) => ({
      category,
      name,
      priority: Number.parseInt(priority || '1', 10) || 1,
    }));
}

function parseEmployment(rawValue) {
  return parsePipeRows(rawValue)
    .filter((parts) => parts.length >= 2)
    .map(([code, label]) => ({ code, label }));
}

function formatInfoResources(items) {
  return (Array.isArray(items) ? items : [])
    .map((item) => [item.resourceType, item.title, item.url].filter(Boolean).join(' | '))
    .join('\n');
}

function formatOrganizerContacts(items) {
  return (Array.isArray(items) ? items : [])
    .map((item) => [item.contactType, item.label, item.value].filter(Boolean).join(' | '))
    .join('\n');
}

function formatMediaContent(items) {
  return (Array.isArray(items) ? items : [])
    .map((item) => [item.kind, item.title, item.url, item.isPrimary ? 'primary' : ''].filter(Boolean).join(' | '))
    .join('\n');
}

function formatStructuredTags(items) {
  return (Array.isArray(items) ? items : [])
    .map((item) => [item.category, item.name, item.priority].filter(Boolean).join(' | '))
    .join('\n');
}

function formatEmployment(items) {
  return (Array.isArray(items) ? items : [])
    .map((item) => [item.code, item.label].filter(Boolean).join(' | '))
    .join('\n');
}

function ensureTzFieldsSection() {
  if (document.getElementById('endDate')) {
    return;
  }

  const formActions = document.querySelector('#vacancyForm .form-actions');
  if (!formActions) {
    return;
  }

  const section = document.createElement('div');
  section.className = 'form-section';
  section.innerHTML = `
    <h2><i data-lucide="sparkles"></i> \u0414\u043e\u043f\u043e\u043b\u043d\u0438\u0442\u0435\u043b\u044c\u043d\u043e</h2>
    <div class="form-grid">
      <div class="form-group">
        <label class="form-label">\u0414\u0430\u0442\u0430 \u043e\u043a\u043e\u043d\u0447\u0430\u043d\u0438\u044f \u043f\u0440\u0438\u0435\u043c\u0430 \u0437\u0430\u044f\u0432\u043e\u043a</label>
        <input type="date" class="form-input" id="endDate">
      </div>
      <div class="form-group">
        <label class="form-label">\u0414\u0430\u0442\u0430 \u043f\u0440\u043e\u0432\u0435\u0434\u0435\u043d\u0438\u044f \u043c\u0435\u0440\u043e\u043f\u0440\u0438\u044f\u0442\u0438\u044f</label>
        <input type="date" class="form-input" id="eventDate">
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">\u0421\u0441\u044b\u043b\u043a\u0430 \u043d\u0430 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044e \u0438\u043b\u0438 \u043f\u043e\u0434\u0440\u043e\u0431\u043d\u043e\u0441\u0442\u0438</label>
      <input type="url" class="form-input" id="registrationLink" placeholder="https://company.example/apply">
    </div>
    <div class="form-group">
      <label class="form-label">Telegram \u0434\u043b\u044f \u0441\u0432\u044f\u0437\u0438</label>
      <input type="text" class="form-input" id="organizerTelegram" placeholder="@company_hr">
    </div>
    <div class="form-group">
      <label class="form-label">\u041e\u0431\u043b\u043e\u0436\u043a\u0430 \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0438</label>
      <input type="url" class="form-input" id="coverImageUrl" placeholder="https://company.example/banner.jpg">
      <div class="logo-hint">\u0415\u0441\u043b\u0438 \u043f\u043e\u043b\u0435 \u043f\u0443\u0441\u0442\u043e\u0435, \u0431\u0443\u0434\u0435\u0442 \u0438\u0441\u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u043d \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043d\u043d\u044b\u0439 \u043b\u043e\u0433\u043e\u0442\u0438\u043f \u043a\u043e\u043c\u043f\u0430\u043d\u0438\u0438.</div>
    </div>
  `;

  formActions.before(section);
  if (window.lucide) {
    lucide.createIcons();
  }
}

function ensureEmployerAccess() {
  const user = getStoredUser();
  if (!user) {
    return;
  }
  if (user.role !== 'employer') {
    alert(currentLanguage === 'ru' ? 'Эта страница доступна только работодателям.' : 'This page is available only for employers.');
    window.location.href = 'index.html';
  }
}

ensureEmployerAccess();

function getEditingOpportunityId() {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('edit');
  const id = Number(raw);
  return Number.isFinite(id) && id > 0 ? id : null;
}

async function loadOpportunityForEditing() {
  const editingId = getEditingOpportunityId();
  if (!editingId) return;

  const token = getStoredToken();
  if (!token) return;

  try {
    const response = await fetch(`/opportunities/${editingId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) return;

    const data = await response.json().catch(() => null);
    if (!data) return;

    document.getElementById('opportunityType').value = data.type || 'vacancy';
    refreshOpportunityFormUi();
    document.getElementById('title').value = data.title || '';
    document.getElementById('company').value = data.company || '';
    document.getElementById('location').value = data.location || '';
    document.getElementById('workType').value = data.locationType || 'remote';
    document.getElementById('description').value = data.fullDesc || '';
    document.getElementById('requirements').value = Array.isArray(data.requirements) ? data.requirements.join('\n') : '';
    document.getElementById('conditions').value = Array.isArray(data.conditions) ? data.conditions.join('\n') : '';
    document.getElementById('endDate').value = data.endDate || '';
    document.getElementById('eventDate').value = data.eventDate || '';
    const registrationResource = Array.isArray(data.infoResources)
      ? data.infoResources.find((item) => item.resourceType === 'registration' || item.resourceType === 'site')
      : null;
    const telegramContact = Array.isArray(data.organizerContacts)
      ? data.organizerContacts.find((item) => item.contactType === 'telegram')
      : null;
    const primaryMedia = Array.isArray(data.mediaContent)
      ? data.mediaContent.find((item) => item.isPrimary) || data.mediaContent[0]
      : null;
    document.getElementById('registrationLink').value = registrationResource?.url || '';
    document.getElementById('organizerTelegram').value = telegramContact?.value || '';
    document.getElementById('coverImageUrl').value = primaryMedia?.url?.startsWith('data:') ? '' : (primaryMedia?.url || '');

    const salary = String(data.salary || '');
    const [fromSalary, toSalary] = salary.includes('-') ? salary.split('-') : [salary, ''];
    document.getElementById('salaryMin').value = (fromSalary || '').trim();
    document.getElementById('salaryMax').value = (toSalary || '').trim();

    const tagsWrap = document.getElementById('skillsTags');
    if (tagsWrap) {
      tagsWrap.innerHTML = '';
      (Array.isArray(data.tags) ? data.tags : []).forEach((tag) => addSkill(tag));
    }

    const primaryContact = Array.isArray(data.organizerContacts)
      ? data.organizerContacts.find((item) => item.contactType === 'email')
      : null;
    if (primaryContact) {
      document.getElementById('contactPerson').value = primaryContact.label || '';
      document.getElementById('contactEmail').value = primaryContact.value || '';
    }
  } catch {
  }
}

document.getElementById('vacancyForm').addEventListener('submit', async function onVacancySubmitCapture(e) {
  e.preventDefault();
  e.stopImmediatePropagation();

  const token = getStoredToken();
  const user = getStoredUser();
  if (!token || !user) {
    alert(currentLanguage === 'ru' ? 'Сначала войдите в аккаунт.' : 'Please sign in first.');
    return;
  }
  if (user.role !== 'employer') {
    alert(currentLanguage === 'ru' ? 'Размещать вакансии может только работодатель.' : 'Only employers can post vacancies.');
    return;
  }

  const title = document.getElementById('title').value.trim();
  const opportunityType = getSelectedOpportunityType();
  const config = getOpportunityFormConfig();
  const location = document.getElementById('location').value.trim();
  const description = document.getElementById('description').value.trim();
  const requirements = document.getElementById('requirements').value.trim();
  const conditions = document.getElementById('conditions').value.trim();
  const locationType = document.getElementById('workType').value;
  const salaryMin = document.getElementById('salaryMin').value.trim();
  const salaryMax = document.getElementById('salaryMax').value.trim();
  const endDate = document.getElementById('endDate').value.trim();
  const eventDate = document.getElementById('eventDate').value.trim();
  const contactPerson = document.getElementById('contactPerson').value.trim();
  const contactEmail = document.getElementById('contactEmail').value.trim();
  const registrationLink = document.getElementById('registrationLink').value.trim();
  const organizerTelegram = document.getElementById('organizerTelegram').value.trim();
  const coverImageUrl = document.getElementById('coverImageUrl').value.trim();
  const tags = Array.from(document.querySelectorAll('#skillsTags .skill-tag'))
    .map((tag) => tag.innerText.replace(/[Р“вЂ”x]$/, '').trim())
    .filter(Boolean);
  const workTypeLabel = document.getElementById('workType')?.selectedOptions?.[0]?.textContent?.trim() || locationType;
  const infoResources = [];
  const organizerContacts = [];
  const mediaContent = [];
  const structuredTags = [];
  const employment = [{ code: locationType, label: workTypeLabel }];

  if (registrationLink) {
    infoResources.push({
      resourceType: 'registration',
      title: opportunityType === 'career_event' ? 'Регистрация на мероприятие' : 'Подробности и отклик',
      url: registrationLink,
    });
  } else if (contactEmail) {
    infoResources.push({
      resourceType: 'contact',
      title: 'Связаться с организатором',
      url: `mailto:${contactEmail}`,
    });
  }

  if (contactEmail) {
    organizerContacts.push({
      contactType: 'email',
      label: contactPerson || 'Основной контакт',
      value: contactEmail,
    });
  }
  if (organizerTelegram) {
    organizerContacts.push({
      contactType: 'telegram',
      label: 'Telegram',
      value: organizerTelegram,
    });
  }

  if (coverImageUrl) {
    mediaContent.push({
      kind: 'image',
      title: '\u041e\u0431\u043b\u043e\u0436\u043a\u0430 \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0438',
      url: coverImageUrl,
      isPrimary: true,
    });
  } else if (logoBase64) {
    mediaContent.push({
      kind: 'image',
      title: '\u041b\u043e\u0433\u043e\u0442\u0438\u043f \u043a\u043e\u043c\u043f\u0430\u043d\u0438\u0438',
      url: 'generated://company-logo',
      preview_url: logoBase64,
      isPrimary: true,
    });
  } else {
    mediaContent.push({
      kind: 'image',
      title: '\u041a\u0430\u0440\u0442\u043e\u0447\u043a\u0430 \u0432\u0430\u043a\u0430\u043d\u0441\u0438\u0438',
      url: 'generated://opportunity-card',
      isPrimary: true,
    });
  }

  tags.forEach((name, index) => {
    structuredTags.push({ category: 'skill', name, priority: index < 3 ? 1 : 2 });
  });
  structuredTags.push({ category: 'format', name: workTypeLabel, priority: 2 });
  structuredTags.push({ category: 'type', name: opportunityType, priority: 3 });

  if (!title || !location || !description || !requirements) {
    alert(currentLanguage === 'ru' ? 'Заполните обязательные поля формы.' : 'Please fill required fields.');
    return;
  }

  if (opportunityType === 'career_event' && !eventDate) {
    alert(currentLanguage === 'ru' ? 'Укажите дату проведения мероприятия.' : 'Please provide the event date.');
    return;
  }

  if (opportunityType !== 'career_event' && !endDate) {
    alert(currentLanguage === 'ru' ? 'Укажите дату окончания приема или актуальности возможности.' : 'Please provide the opportunity end date.');
    return;
  }

  if (!infoResources.length || !mediaContent.length || !organizerContacts.length) {
    alert(currentLanguage === 'ru'
      ? '\u0414\u043e\u0431\u0430\u0432\u044c\u0442\u0435 \u043a\u043e\u043d\u0442\u0430\u043a\u0442 \u0434\u043b\u044f \u0441\u0432\u044f\u0437\u0438 \u0438 \u043b\u0438\u0431\u043e \u0441\u0441\u044b\u043b\u043a\u0443, \u043b\u0438\u0431\u043e \u043b\u043e\u0433\u043e\u0442\u0438\u043f/\u043e\u0431\u043b\u043e\u0436\u043a\u0443 \u0434\u043b\u044f \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0438.'
      : 'Please provide contact details and either a link or card image.');
    return;
  }

  if (description.length < 10) {
    document.getElementById('description')?.classList.add('error');
    alert(currentLanguage === 'ru'
      ? 'Описание вакансии должно содержать минимум 10 символов.'
      : 'The vacancy description must contain at least 10 characters.');
    return;
  }
  document.getElementById('description')?.classList.remove('error');

  const salary = (salaryMin || salaryMax)
    ? `${salaryMin || 0}-${salaryMax || salaryMin || 0}`
    : '';

  const payload = {
    title,
    salary,
    fullDesc: description,
    requirements: requirements.split('\n').map((x) => x.trim()).filter(Boolean),
    conditions: conditions.split('\n').map((x) => x.trim()).filter(Boolean),
    tags,
    endDate: endDate || null,
    eventDate: eventDate || null,
    mediaContent,
    infoResources,
    organizerContacts,
    structuredTags,
    employment,
    type: opportunityType,
    location,
    locationType,
    experience: 'junior',
    coords: null,
    status: 'active',
  };

  try {
    const editingId = getEditingOpportunityId();
      const response = await fetch(editingId ? `/opportunities/${editingId}` : '/opportunities', {
      method: editingId ? 'PUT' : 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const fallbackErrorMessage = currentLanguage === 'ru' ? config.errorText : 'Failed to publish opportunity.';
      const message = typeof data.detail === 'string'
        ? data.detail
        : (currentLanguage === 'ru' ? config.errorText : 'Failed to publish opportunity.');
      alert(extractApiErrorMessage(data, fallbackErrorMessage));
      return;
    }

    alert(currentLanguage === 'ru' ? config.successText : 'Opportunity published.');
    window.location.href = `job.html?type=${encodeURIComponent(opportunityType)}`;
  } catch {
    alert(currentLanguage === 'ru' ? config.errorText : 'Failed to publish opportunity.');
  }
}, true);

document.addEventListener('DOMContentLoaded', () => {
  ensureTzFieldsSection();
  document.getElementById('opportunityType')?.addEventListener('change', refreshOpportunityFormUi);
  refreshOpportunityFormUi();
  loadOpportunityForEditing().catch(() => {});
});
