const internships = [
  {
    id: 2,
    title: { ru: 'Backend Intern (Python)', en: 'Backend Intern (Python)' },
    company: { ru: 'VK', en: 'VK' },
    salary: { ru: '60 000 — 80 000 ₽', en: '60,000 — 80,000 RUB' },
    tags: { ru: ['Python', 'Django', 'PostgreSQL', 'Docker'], en: ['Python', 'Django', 'PostgreSQL', 'Docker'] },
    fullDesc: {
      ru: 'Летняя стажировка для студентов 3-4 курсов. Реальные задачи, опытные наставники, возможность получить оффер.',
      en: 'Summer internship for 3-4 year students. Real tasks, experienced mentors, opportunity to get an offer.'
    },
    requirements: {
      ru: ['Базовые знания Python', 'Понимание основ Django', 'Знание SQL', 'Желание учиться'],
      en: ['Basic Python knowledge', 'Understanding of Django basics', 'SQL knowledge', 'Willingness to learn']
    },
    conditions: {
      ru: ['Оплачиваемая стажировка', 'Гибкий график', 'Наставник', 'Возможность трудоустройства'],
      en: ['Paid internship', 'Flexible schedule', 'Mentor', 'Employment opportunity']
    }
  },
  {
    id: 9,
    title: { ru: 'Frontend Intern (React)', en: 'Frontend Intern (React)' },
    company: { ru: 'Тинькофф', en: 'Tinkoff' },
    salary: { ru: '50 000 — 70 000 ₽', en: '50,000 — 70,000 RUB' },
    tags: { ru: ['React', 'TypeScript', 'Redux', 'JavaScript'], en: ['React', 'TypeScript', 'Redux', 'JavaScript'] },
    fullDesc: {
      ru: 'Стажировка в команде разработки клиентской части Tinkoff. Работа с современным стеком.',
      en: 'Internship in Tinkoff frontend development team. Working with modern stack.'
    },
    requirements: {
      ru: ['Знание JavaScript', 'Опыт работы с React', 'Понимание TypeScript', 'Основы Git'],
      en: ['JavaScript knowledge', 'Experience with React', 'Understanding of TypeScript', 'Git basics']
    },
    conditions: {
      ru: ['Оплачиваемая стажировка', 'Удалённый формат', 'Менторство', 'Дружный коллектив'],
      en: ['Paid internship', 'Remote format', 'Mentorship', 'Friendly team']
    }
  },
  {
    id: 10,
    title: { ru: 'Machine Learning Intern', en: 'Machine Learning Intern' },
    company: { ru: 'Яндекс', en: 'Yandex' },
    salary: { ru: '70 000 — 90 000 ₽', en: '70,000 — 90,000 RUB' },
    tags: { ru: ['Python', 'ML', 'PyTorch', 'Scikit-learn'], en: ['Python', 'ML', 'PyTorch', 'Scikit-learn'] },
    fullDesc: {
      ru: 'Стажировка в команде ML Яндекса. Работа над алгоритмами рекомендаций и ранжирования.',
      en: 'Internship in Yandex ML team. Working on recommendation and ranking algorithms.'
    },
    requirements: {
      ru: ['Знание Python', 'Основы машинного обучения', 'Опыт с библиотеками (PyTorch, Scikit-learn)', 'Математическая база'],
      en: ['Python knowledge', 'Basics of machine learning', 'Experience with libraries (PyTorch, Scikit-learn)', 'Mathematical background']
    },
    conditions: {
      ru: ['Оплачиваемая стажировка', 'Офис в Москве', 'Наставник', 'Перспективы роста'],
      en: ['Paid internship', 'Office in Moscow', 'Mentor', 'Growth prospects']
    }
  },
  {
    id: 11,
    title: { ru: 'Android Intern (Kotlin)', en: 'Android Intern (Kotlin)' },
    company: { ru: 'Avito', en: 'Avito' },
    salary: { ru: '55 000 — 75 000 ₽', en: '55,000 — 75,000 RUB' },
    tags: { ru: ['Kotlin', 'Android', 'Jetpack', 'Coroutines'], en: ['Kotlin', 'Android', 'Jetpack', 'Coroutines'] },
    fullDesc: {
      ru: 'Стажировка в команде Android-разработки Авито. Работа над реальными фичами приложения.',
      en: 'Internship in Avito Android development team. Working on real app features.'
    },
    requirements: {
      ru: ['Базовые знания Kotlin', 'Понимание Android SDK', 'Опыт с Android Studio', 'Желание развиваться'],
      en: ['Basic Kotlin knowledge', 'Understanding of Android SDK', 'Experience with Android Studio', 'Desire to grow']
    },
    conditions: {
      ru: ['Оплачиваемая стажировка', 'Гибридный формат', 'Наставник', 'Молодая команда'],
      en: ['Paid internship', 'Hybrid format', 'Mentor', 'Young team']
    }
  },
  {
    id: 12,
    title: { ru: 'QA Intern', en: 'QA Intern' },
    company: { ru: 'Ozon', en: 'Ozon' },
    salary: { ru: '45 000 — 60 000 ₽', en: '45,000 — 60,000 RUB' },
    tags: { ru: ['Python', 'Selenium', 'Pytest', 'Postman'], en: ['Python', 'Selenium', 'Pytest', 'Postman'] },
    fullDesc: {
      ru: 'Стажировка в отделе тестирования Ozon. Автоматизация тестирования, работа с CI/CD.',
      en: 'Internship in Ozon QA department. Test automation, working with CI/CD.'
    },
    requirements: {
      ru: ['Базовые знания Python', 'Понимание процессов тестирования', 'Желание автоматизировать', 'Внимательность'],
      en: ['Basic Python knowledge', 'Understanding of testing processes', 'Desire to automate', 'Attention to detail']
    },
    conditions: {
      ru: ['Оплачиваемая стажировка', 'Удалённо', 'Наставник', 'Карьерный рост'],
      en: ['Paid internship', 'Remote', 'Mentor', 'Career growth']
    }
  }
];

let currentLanguage = 'ru';
let isLoggedIn = false;
let currentInternshipId = null;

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

function renderInternships() {
  const grid = document.getElementById('internshipsGrid');
  if (!grid) return;
  grid.innerHTML = '';
  internships.forEach(intern => {
    const card = document.createElement('div');
    card.className = 'vacancy-card';
    card.setAttribute('data-id', intern.id);
    card.innerHTML = `
      <h3>${intern.title[currentLanguage]}</h3>
      <div class="company"><i data-lucide="building-2" width="18" height="18"></i> ${intern.company[currentLanguage]}</div>
      <div class="salary">${intern.salary[currentLanguage]}</div>
      <div class="tags">
        ${intern.tags[currentLanguage].map(tag => `<span class="tag"><i data-lucide="tag" width="14" height="14"></i>${tag}</span>`).join('')}
      </div>
      <button class="btn-details" data-id="${intern.id}">${currentLanguage === 'ru' ? 'Подробнее' : 'Details'}</button>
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

function openDetailModal(internshipId) {
  currentInternshipId = internshipId;
  const internship = internships.find(i => i.id === internshipId);
  if (!internship) return;

  document.getElementById('detailTitle').textContent = internship.title[currentLanguage];
  document.getElementById('detailCompany').innerHTML = `<i data-lucide="building-2" width="18" height="18"></i> ${internship.company[currentLanguage]}`;

  const body = document.getElementById('detailBody');
  body.innerHTML = `
    <div class="detail-salary">${internship.salary[currentLanguage]}</div>
    <div class="detail-tags">
      ${internship.tags[currentLanguage].map(tag => `<span class="tag"><i data-lucide="tag" width="16" height="16"></i>${tag}</span>`).join('')}
    </div>
    <div class="detail-section">
      <h3><i data-lucide="file-text" width="20" height="20"></i> ${currentLanguage === 'ru' ? 'О стажировке' : 'About'}</h3>
      <p>${internship.fullDesc[currentLanguage]}</p>
    </div>
    <div class="detail-section">
      <h3><i data-lucide="check-circle" width="20" height="20"></i> ${currentLanguage === 'ru' ? 'Требования' : 'Requirements'}</h3>
      <ul>${internship.requirements[currentLanguage].map(req => `<li>${req}</li>`).join('')}</ul>
    </div>
    <div class="detail-section">
      <h3><i data-lucide="star" width="20" height="20"></i> ${currentLanguage === 'ru' ? 'Условия' : 'Conditions'}</h3>
      <ul>${internship.conditions[currentLanguage].map(cond => `<li>${cond}</li>`).join('')}</ul>
    </div>
    <button class="btn-apply" id="applyFromDetail">${currentLanguage === 'ru' ? 'Откликнуться' : 'Apply'}</button>
  `;

  if (window.lucide) lucide.createIcons();

  document.getElementById('applyFromDetail').addEventListener('click', () => {
    if (!isLoggedIn) {
      closeModal('detailModal');
      openModal('loginModal');
    } else {
      alert(currentLanguage === 'ru' ? 'Вы откликнулись на стажировку!' : 'You have applied for the internship!');
    }
  });

  openModal('detailModal');
}

function updateLanguage(lang) {
  currentLanguage = lang;
  document.getElementById('internshipsTitle').textContent = lang === 'ru' ? 'Стажировки' : 'Internships';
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
  renderInternships();
}

function initApp() {
  renderInternships();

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
