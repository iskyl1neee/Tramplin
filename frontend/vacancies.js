const vacancies = [
  {
    id: 1,
    title: { ru: 'Senior Frontend Developer', en: 'Senior Frontend Developer' },
    company: { ru: 'ООО «Трамплин Технологии»', en: 'Tramplin Technologies LLC' },
    salary: { ru: 'от 350 000 ₽', en: 'from 350,000 RUB' },
    tags: { ru: ['React', 'TypeScript', 'удалённо'], en: ['React', 'TypeScript', 'remote'] },
    fullDesc: {
      ru: 'Мы ищем опытного frontend-разработчика для работы над ядром нашей платформы. Вы будете создавать новые интерфейсы, улучшать существующие и влиять на архитектуру продукта. Команда распределённая, используем современный стек: React, TypeScript, Next.js, Tailwind, GraphQL.',
      en: 'We are looking for an experienced frontend developer to work on the core of our platform. You will create new interfaces, improve existing ones, and influence the product architecture. The team is distributed, we use modern stack: React, TypeScript, Next.js, Tailwind, GraphQL.'
    },
    requirements: {
      ru: ['Глубокое знание JavaScript/TypeScript, React', 'Опыт с Next.js', 'Понимание доступности и производительности', 'Умение работать в команде', 'Английский для чтения документации'],
      en: ['Deep knowledge of JavaScript/TypeScript, React', 'Experience with Next.js', 'Understanding of accessibility and performance', 'Team player', 'English for reading documentation']
    },
    conditions: {
      ru: ['Конкурентная зарплата', 'Полностью удалённо или гибрид в Москве', 'Гибкий график', 'Современное оборудование', 'Дружная команда'],
      en: ['Competitive salary', 'Fully remote or hybrid in Moscow', 'Flexible schedule', 'Modern equipment', 'Friendly team']
    }
  },
  {
    id: 2,
    title: { ru: 'Backend Developer (Python)', en: 'Backend Developer (Python)' },
    company: { ru: 'ООО «Трамплин Технологии»', en: 'Tramplin Technologies LLC' },
    salary: { ru: 'от 300 000 ₽', en: 'from 300,000 RUB' },
    tags: { ru: ['Python', 'Django', 'PostgreSQL'], en: ['Python', 'Django', 'PostgreSQL'] },
    fullDesc: {
      ru: 'Присоединяйтесь к команде бэкенда. Мы строим масштабируемые сервисы для тысяч пользователей. Стек: Python, Django, DRF, PostgreSQL, Redis, Docker.',
      en: 'Join the backend team. We are building scalable services for thousands of users. Stack: Python, Django, DRF, PostgreSQL, Redis, Docker.'
    },
    requirements: {
      ru: ['Опыт Python от 3 лет', 'Знание Django/DRF', 'Опыт с реляционными БД', 'Понимание REST', 'Git, Docker'],
      en: ['3+ years Python experience', 'Knowledge of Django/DRF', 'Experience with relational databases', 'Understanding of REST', 'Git, Docker']
    },
    conditions: {
      ru: ['Официальное оформление', 'ДМС', 'Гибкое начало дня', 'Можно удалённо'],
      en: ['Official employment', 'Health insurance', 'Flexible start', 'Remote possible']
    }
  },
  {
    id: 3,
    title: { ru: 'iOS Developer', en: 'iOS Developer' },
    company: { ru: 'Трамплин Мобайл', en: 'Tramplin Mobile' },
    salary: { ru: 'от 330 000 ₽', en: 'from 330,000 RUB' },
    tags: { ru: ['Swift', 'SwiftUI', 'iOS'], en: ['Swift', 'SwiftUI', 'iOS'] },
    fullDesc: {
      ru: 'Работа над новым мобильным приложением с нуля. Проект амбициозный, используем современные подходы.',
      en: 'Working on a new mobile application from scratch. Ambitious project, we use modern approaches.'
    },
    requirements: {
      ru: ['Опыт разработки под iOS от 2 лет', 'Знание Swift', 'Опыт с UIKit/SwiftUI', 'Понимание многопоточности'],
      en: ['2+ years of iOS development', 'Swift knowledge', 'Experience with UIKit/SwiftUI', 'Understanding of multithreading']
    },
    conditions: {
      ru: ['Удалёнка', 'Гибкий график', 'Оплата курсов', 'Молодая команда'],
      en: ['Remote', 'Flexible schedule', 'Course reimbursement', 'Young team']
    }
  },
  {
    id: 4,
    title: { ru: 'QA Engineer', en: 'QA Engineer' },
    company: { ru: 'Трамплин Технологии', en: 'Tramplin Technologies' },
    salary: { ru: 'от 200 000 ₽', en: 'from 200,000 RUB' },
    tags: { ru: ['QA', 'автоматизация', 'Selenium'], en: ['QA', 'automation', 'Selenium'] },
    fullDesc: {
      ru: 'Обеспечение качества продукта. Писать автотесты, проверять новые фичи, участвовать в планировании.',
      en: 'Ensuring product quality. Write autotests, check new features, participate in planning.'
    },
    requirements: {
      ru: ['Опыт тестирования от 1 года', 'Базовые знания SQL', 'Понимание жизненного цикла багов', 'Желание автоматизировать'],
      en: ['1+ year of testing experience', 'Basic SQL knowledge', 'Understanding of bug lifecycle', 'Desire to automate']
    },
    conditions: {
      ru: ['Полная занятость', 'Офис в центре или удалённо', 'Чай, печеньки', 'Корпоративы'],
      en: ['Full-time', 'Office downtown or remote', 'Snacks', 'Team building']
    }
  },
  {
    id: 5,
    title: { ru: 'Product Manager', en: 'Product Manager' },
    company: { ru: 'Трамплин', en: 'Tramplin' },
    salary: { ru: 'от 400 000 ₽', en: 'from 400,000 RUB' },
    tags: { ru: ['управление', 'аналитика', 'Agile'], en: ['management', 'analytics', 'Agile'] },
    fullDesc: {
      ru: 'Стратегия развития продукта, взаимодействие с командами, аналитика рынка. Определение требований и приоритетов.',
      en: 'Product development strategy, interaction with teams, market analytics. Defining requirements and priorities.'
    },
    requirements: {
      ru: ['Опыт управления IT-продуктами от 2 лет', 'Аналитическое мышление', 'Знание Agile', 'Английский – Intermediate+'],
      en: ['2+ years of IT product management', 'Analytical mindset', 'Knowledge of Agile', 'English – Intermediate+']
    },
    conditions: {
      ru: ['Высокая зарплата', 'Возможность влиять на продукт', 'Гибкий график', 'ДМС'],
      en: ['High salary', 'Opportunity to influence the product', 'Flexible schedule', 'Health insurance']
    }
  }
];

let currentLanguage = 'ru';
let isLoggedIn = false;
let currentVacancyId = null;
const vacancyChatContacts = {
  1: 'team@codeforge.local',
  2: 'jobs@nebulasoft.local',
  3: 'career@bytebridge.local',
  4: 'team@codeforge.local',
  5: 'jobs@nebulasoft.local',
};

function getVacancyChatIdentity(vacancyId) {
  return vacancyChatContacts[vacancyId] || 'team@codeforge.local';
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

function renderVacancies() {
  const grid = document.getElementById('vacanciesGrid');
  if (!grid) return;
  grid.innerHTML = '';
  vacancies.forEach(vac => {
    const card = document.createElement('div');
    card.className = 'vacancy-card';
    card.setAttribute('data-id', vac.id);
    card.innerHTML = `
      <h3>${vac.title[currentLanguage]}</h3>
      <div class="company"><i data-lucide="building-2" width="18" height="18"></i> ${vac.company[currentLanguage]}</div>
      <div class="salary">${vac.salary[currentLanguage]}</div>
      <div class="tags">
        ${vac.tags[currentLanguage].map(tag => `<span class="tag"><i data-lucide="tag" width="14" height="14"></i>${tag}</span>`).join('')}
      </div>
      <button class="btn-details" data-id="${vac.id}">${currentLanguage === 'ru' ? 'Подробнее' : 'Details'}</button>
    `;
    grid.appendChild(card);
  });

  if (window.lucide) lucide.createIcons();

  document.querySelectorAll('.btn-details').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.getAttribute('data-id'));
      openDetailModal(id);
    });
  });

  document.querySelectorAll('.vacancy-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.classList.contains('btn-details')) return;
      const id = parseInt(card.getAttribute('data-id'));
      openDetailModal(id);
    });
  });
}

function openDetailModal(vacancyId) {
  currentVacancyId = vacancyId;
  const vacancy = vacancies.find(v => v.id === vacancyId);
  if (!vacancy) return;

  document.getElementById('detailTitle').textContent = vacancy.title[currentLanguage];
  document.getElementById('detailCompany').innerHTML = `<i data-lucide="building-2" width="18" height="18"></i> ${vacancy.company[currentLanguage]}`;

  const body = document.getElementById('detailBody');
  body.innerHTML = `
    <div class="detail-salary">${vacancy.salary[currentLanguage]}</div>
    <div class="detail-tags">
      ${vacancy.tags[currentLanguage].map(tag => `<span class="tag"><i data-lucide="tag" width="16" height="16"></i>${tag}</span>`).join('')}
    </div>
    <div class="detail-section">
      <h3><i data-lucide="file-text" width="20" height="20"></i> ${currentLanguage === 'ru' ? 'О вакансии' : 'About'}</h3>
      <p>${vacancy.fullDesc[currentLanguage]}</p>
    </div>
    <div class="detail-section">
      <h3><i data-lucide="check-circle" width="20" height="20"></i> ${currentLanguage === 'ru' ? 'Требования' : 'Requirements'}</h3>
      <ul>${vacancy.requirements[currentLanguage].map(req => `<li>${req}</li>`).join('')}</ul>
    </div>
    <div class="detail-section">
      <h3><i data-lucide="star" width="20" height="20"></i> ${currentLanguage === 'ru' ? 'Условия' : 'Conditions'}</h3>
      <ul>${vacancy.conditions[currentLanguage].map(cond => `<li>${cond}</li>`).join('')}</ul>
    </div>
    <div style="display:flex; gap:12px; flex-wrap:wrap; margin-top:24px;">
      <button class="btn-apply" id="applyFromDetail">${currentLanguage === 'ru' ? 'Откликнуться' : 'Apply'}</button>
      <button class="btn-apply" id="contactFromDetail" style="background: rgba(124, 58, 237, 0.16); color: #E9D5FF; border: 1px solid rgba(167, 139, 250, 0.35);">${currentLanguage === 'ru' ? 'Связаться' : 'Contact'}</button>
    </div>
  `;

  if (window.lucide) lucide.createIcons();

  document.getElementById('applyFromDetail').addEventListener('click', () => {
    if (!isLoggedIn) {
      closeModal('detailModal');
      openModal('loginModal');
    } else {
      alert(currentLanguage === 'ru' ? 'Вы откликнулись на вакансию!' : 'You have applied for the vacancy!');
    }
  });

  document.getElementById('contactFromDetail').addEventListener('click', async () => {
    closeModal('detailModal');
    if (typeof window.startHireChatWithIdentity !== 'function') {
      alert(currentLanguage === 'ru' ? 'Чат пока недоступен.' : 'Chat is unavailable.');
      return;
    }

    try {
      await window.startHireChatWithIdentity(
        getVacancyChatIdentity(vacancyId),
        currentLanguage === 'ru'
          ? `Здравствуйте! Хочу обсудить вакансию "${vacancy.title.ru}".`
          : `Hello! I would like to discuss the vacancy "${vacancy.title.en}".`
      );
    } catch (error) {
      alert(error instanceof Error ? error.message : (currentLanguage === 'ru' ? 'Не удалось открыть чат.' : 'Could not open chat.'));
    }
  });

  openModal('detailModal');
}

function updateLanguage(lang) {
  currentLanguage = lang;
  document.getElementById('vacanciesTitle').textContent = lang === 'ru' ? 'Вакансии' : 'Jobs';
  document.getElementById('navHome').textContent = lang === 'ru' ? 'На главную' : 'Home';
  document.getElementById('navAbout').textContent = lang === 'ru' ? 'О платформе' : 'About';
  document.getElementById('chatText').textContent = lang === 'ru' ? 'Чат соискателей' : 'Chat';
  document.getElementById('loginTitle').textContent = lang === 'ru' ? 'Вход в аккаунт' : 'Login';
  document.getElementById('loginSubtitle').textContent = lang === 'ru' ? 'Войдите, чтобы продолжить' : 'Sign in to continue';
  document.getElementById('loginEmailLabel').textContent = lang === 'ru' ? 'Email' : 'Email';
  document.getElementById('loginPhoneLabel').textContent = lang === 'ru' ? 'Номер телефона' : 'Phone number';
  document.getElementById('loginPasswordLabel').textContent = lang === 'ru' ? 'Пароль' : 'Password';
  document.getElementById('rememberText').textContent = lang === 'ru' ? 'Запомнить меня' : 'Remember me';
  document.getElementById('forgotPassword').textContent = lang === 'ru' ? 'Забыли пароль?' : 'Forgot password?';
  document.getElementById('orText').textContent = lang === 'ru' ? 'или' : 'or';
  document.getElementById('loginSubmit').textContent = lang === 'ru' ? 'Войти' : 'Login';
  document.getElementById('profileMenuItem').textContent = lang === 'ru' ? 'Профиль' : 'Profile';
  document.getElementById('settingsMenuItem').textContent = lang === 'ru' ? 'Настройки' : 'Settings';
  document.getElementById('logoutMenuItem').textContent = lang === 'ru' ? 'Выйти' : 'Logout';
  renderVacancies();
}

function initApp() {
  renderVacancies();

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
}

document.addEventListener('DOMContentLoaded', () => {
  if (typeof lucide !== 'undefined') {
    initApp();
  } else {
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js';
    script.onload = () => {
      initApp();
    };
    document.head.appendChild(script);
  }
});
