const mentorships = [
  {
    id: 3,
    title: { ru: 'Программа менторства для Data Scientists', en: 'Mentorship Program for Data Scientists' },
    company: { ru: 'Тинькофф', en: 'Tinkoff' },
    date: { ru: 'Старт: 15 февраля', en: 'Start: February 15' },
    tags: { ru: ['Machine Learning', 'Python', 'Data Science', 'ML'], en: ['Machine Learning', 'Python', 'Data Science', 'ML'] },
    fullDesc: {
      ru: '6-недельная программа с персональным ментором из команды ML Тинькофф. Разбор проектов, code review, карьерные консультации.',
      en: '6-week program with a personal mentor from Tinkoff ML team. Project reviews, code review, career consultations.'
    },
    requirements: {
      ru: ['Базовые знания ML', 'Опыт программирования на Python', 'Желание развиваться в Data Science'],
      en: ['Basic ML knowledge', 'Python programming experience', 'Desire to grow in Data Science']
    },
    conditions: {
      ru: ['Бесплатно', 'Персональный ментор', 'Гибкий график', 'Сертификат'],
      en: ['Free', 'Personal mentor', 'Flexible schedule', 'Certificate']
    }
  },
  {
    id: 13,
    title: { ru: 'Менторство для Frontend-разработчиков', en: 'Mentorship for Frontend Developers' },
    company: { ru: 'Яндекс', en: 'Yandex' },
    date: { ru: 'Старт: 1 марта', en: 'Start: March 1' },
    tags: { ru: ['JavaScript', 'React', 'TypeScript', 'Frontend'], en: ['JavaScript', 'React', 'TypeScript', 'Frontend'] },
    fullDesc: {
      ru: 'Персональное менторство от senior-разработчиков Яндекса. Помощь в развитии, code review, карьерные консультации.',
      en: 'Personal mentorship from Yandex senior developers. Help in development, code review, career consultations.'
    },
    requirements: {
      ru: ['Опыт работы с JavaScript', 'Знание React', 'Понимание TypeScript'],
      en: ['Experience with JavaScript', 'Knowledge of React', 'Understanding of TypeScript']
    },
    conditions: {
      ru: ['Бесплатно', 'Опытные менторы', 'Индивидуальный план', 'Сертификат'],
      en: ['Free', 'Experienced mentors', 'Individual plan', 'Certificate']
    }
  },
  {
    id: 14,
    title: { ru: 'Наставничество для iOS-разработчиков', en: 'Mentorship for iOS Developers' },
    company: { ru: 'VK', en: 'VK' },
    date: { ru: 'Старт: 10 марта', en: 'Start: March 10' },
    tags: { ru: ['Swift', 'iOS', 'SwiftUI', 'UIKit'], en: ['Swift', 'iOS', 'SwiftUI', 'UIKit'] },
    fullDesc: {
      ru: 'Программа наставничества от ведущих iOS-разработчиков VK. Разбор реальных проектов, помощь в трудоустройстве.',
      en: 'Mentorship program from VK leading iOS developers. Real project reviews, job placement assistance.'
    },
    requirements: {
      ru: ['Базовые знания Swift', 'Опыт создания простых приложений', 'Желание учиться'],
      en: ['Basic Swift knowledge', 'Experience building simple apps', 'Willingness to learn']
    },
    conditions: {
      ru: ['Бесплатно', 'Наставник из VK', 'Реальные кейсы', 'Карьерные консультации'],
      en: ['Free', 'Mentor from VK', 'Real cases', 'Career consultations']
    }
  },
  {
    id: 15,
    title: { ru: 'Менторство по Java для Middle разработчиков', en: 'Java Mentorship for Middle Developers' },
    company: { ru: 'SberTech', en: 'SberTech' },
    date: { ru: 'Старт: 20 февраля', en: 'Start: February 20' },
    tags: { ru: ['Java', 'Spring', 'Microservices', 'Kafka'], en: ['Java', 'Spring', 'Microservices', 'Kafka'] },
    fullDesc: {
      ru: 'Персональное менторство для Java-разработчиков уровня Middle. Подготовка к Senior позиции.',
      en: 'Personal mentorship for Java developers at Middle level. Preparation for Senior position.'
    },
    requirements: {
      ru: ['Опыт работы с Java от 2 лет', 'Знание Spring', 'Опыт с микросервисами'],
      en: ['2+ years of Java experience', 'Knowledge of Spring', 'Experience with microservices']
    },
    conditions: {
      ru: ['Бесплатно', 'Ментор уровня Senior+', 'Интенсив', 'Сертификат'],
      en: ['Free', 'Senior+ mentor', 'Intensive', 'Certificate']
    }
  },
  {
    id: 16,
    title: { ru: 'Карьерное менторство для начинающих', en: 'Career Mentorship for Beginners' },
    company: { ru: 'Avito', en: 'Avito' },
    date: { ru: 'Старт: 5 марта', en: 'Start: March 5' },
    tags: { ru: ['Career', 'Soft Skills', 'Interviews', 'Resume'], en: ['Career', 'Soft Skills', 'Interviews', 'Resume'] },
    fullDesc: {
      ru: 'Помощь в выборе пути в IT, подготовка к собеседованиям, составление резюме от HR Avito.',
      en: 'Help in choosing a path in IT, interview preparation, resume writing from Avito HR.'
    },
    requirements: {
      ru: ['Начинающим в IT', 'Желание развиваться', 'Активная позиция'],
      en: ['Beginners in IT', 'Desire to grow', 'Active position']
    },
    conditions: {
      ru: ['Бесплатно', 'Консультации HR', 'Индивидуальный подход', 'Онлайн'],
      en: ['Free', 'HR consultations', 'Individual approach', 'Online']
    }
  }
];

let currentLanguage = 'ru';
let isLoggedIn = false;
let currentMentorshipId = null;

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

function renderMentorships() {
  const grid = document.getElementById('mentorshipsGrid');
  if (!grid) return;
  grid.innerHTML = '';
  mentorships.forEach(ment => {
    const card = document.createElement('div');
    card.className = 'vacancy-card';
    card.setAttribute('data-id', ment.id);
    card.innerHTML = `
      <h3>${ment.title[currentLanguage]}</h3>
      <div class="company"><i data-lucide="building-2" width="18" height="18"></i> ${ment.company[currentLanguage]}</div>
      <div class="date">${ment.date[currentLanguage]}</div>
      <div class="tags">
        ${ment.tags[currentLanguage].map(tag => `<span class="tag"><i data-lucide="tag" width="14" height="14"></i>${tag}</span>`).join('')}
      </div>
      <button class="btn-details" data-id="${ment.id}">${currentLanguage === 'ru' ? 'Подробнее' : 'Details'}</button>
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

function openDetailModal(mentorshipId) {
  currentMentorshipId = mentorshipId;
  const mentorship = mentorships.find(m => m.id === mentorshipId);
  if (!mentorship) return;

  document.getElementById('detailTitle').textContent = mentorship.title[currentLanguage];
  document.getElementById('detailCompany').innerHTML = `<i data-lucide="building-2" width="18" height="18"></i> ${mentorship.company[currentLanguage]}`;

  const body = document.getElementById('detailBody');
  body.innerHTML = `
    <div class="detail-date">${mentorship.date[currentLanguage]}</div>
    <div class="detail-tags">
      ${mentorship.tags[currentLanguage].map(tag => `<span class="tag"><i data-lucide="tag" width="16" height="16"></i>${tag}</span>`).join('')}
    </div>
    <div class="detail-section">
      <h3><i data-lucide="file-text" width="20" height="20"></i> ${currentLanguage === 'ru' ? 'О программе' : 'About'}</h3>
      <p>${mentorship.fullDesc[currentLanguage]}</p>
    </div>
    <div class="detail-section">
      <h3><i data-lucide="check-circle" width="20" height="20"></i> ${currentLanguage === 'ru' ? 'Требования' : 'Requirements'}</h3>
      <ul>${mentorship.requirements[currentLanguage].map(req => `<li>${req}</li>`).join('')}</ul>
    </div>
    <div class="detail-section">
      <h3><i data-lucide="star" width="20" height="20"></i> ${currentLanguage === 'ru' ? 'Условия' : 'Conditions'}</h3>
      <ul>${mentorship.conditions[currentLanguage].map(cond => `<li>${cond}</li>`).join('')}</ul>
    </div>
    <button class="btn-apply" id="applyFromDetail">${currentLanguage === 'ru' ? 'Записаться' : 'Apply'}</button>
  `;

  if (window.lucide) lucide.createIcons();

  document.getElementById('applyFromDetail').addEventListener('click', () => {
    if (!isLoggedIn) {
      closeModal('detailModal');
      openModal('loginModal');
    } else {
      alert(currentLanguage === 'ru' ? 'Вы записались на программу менторства!' : 'You have applied for the mentorship program!');
    }
  });

  openModal('detailModal');
}

function updateLanguage(lang) {
  currentLanguage = lang;
  document.getElementById('mentorshipsTitle').textContent = lang === 'ru' ? 'Менторство' : 'Mentorship';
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
  renderMentorships();
}

function initApp() {
  renderMentorships();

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
