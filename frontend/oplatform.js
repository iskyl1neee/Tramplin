let currentLanguage = 'ru';
let isLoggedIn = false;

const translations = {
  ru: {
    heroTitle: 'О платформе',
    heroTitleSpan: 'Трамплин',
    heroDesc: 'Мост между талантливыми студентами и ведущими IT-компаниями России',
    missionTitle: 'Наша миссия',
    missionDesc: 'Создать экосистему, где каждый студент и молодой специалист может найти свой путь в IT, а компании — получить доступ к лучшим молодым талантам. Мы верим, что правильное начало карьеры — это трамплин к большим достижениям.',
    statYears: 'лет опыта команды',
    statCompanies: 'компаний-партнёров',
    statStudents: 'студентов на платформе',
    statSuccess: 'успешных трудоустройств',
    valuesTitle: 'Наши ценности',
    value1Title: 'Доверие',
    value1Desc: 'Мы создаём безопасную среду для студентов и компаний, проверяя каждую вакансию и каждого работодателя.',
    value2Title: 'Развитие',
    value2Desc: 'Помогаем расти как профессионалам, так и компаниям, предоставляя инструменты для карьерного роста.',
    value3Title: 'Сообщество',
    value3Desc: 'Объединяем студентов, выпускников, HR и IT-специалистов в единое сообщество.',
    value4Title: 'Инновации',
    value4Desc: 'Постоянно совершенствуем платформу, внедряя новые технологии и подходы.',
    howItWorksTitle: 'Как это работает',
    step1Title: 'Регистрация',
    step1Desc: 'Создайте профиль соискателя или компании за 5 минут',
    step2Title: 'Поиск',
    step2Desc: 'Находите подходящие вакансии, стажировки или программы менторства',
    step3Title: 'Отклик',
    step3Desc: 'Откликайтесь на интересные предложения одним кликом',
    step4Title: 'Трудоустройство',
    step4Desc: 'Проходите собеседования и начинайте карьеру в IT',
    audienceTitle: 'Кому подходит платформа',
    audienceStudents: 'Студентам',
    audienceStudentsDesc: 'Ищете стажировку или первую работу? У нас есть сотни предложений от ведущих IT-компаний.',
    studentsItem1: 'Стажировки с возможностью трудоустройства',
    studentsItem2: 'Программы менторства от экспертов',
    studentsItem3: 'Карьерные консультации и подготовка к собеседованиям',
    audienceEmployers: 'Работодателям',
    audienceEmployersDesc: 'Найдите лучших молодых специалистов для своей команды.',
    employersItem1: 'Доступ к базе талантливых студентов',
    employersItem2: 'Размещение вакансий и стажировок',
    employersItem3: 'Проведение мероприятий и хакатонов',
    audienceUniversities: 'Вузам',
    audienceUniversitiesDesc: 'Развивайте карьерные возможности своих студентов.',
    universitiesItem1: 'Доступ к статистике трудоустройства',
    universitiesItem2: 'Партнёрство с IT-компаниями',
    universitiesItem3: 'Организация мероприятий и встреч',
    teamTitle: 'Команда Трамплин',
    contactTitle: 'Свяжитесь с нами',
    contactDesc: 'Есть вопросы? Мы всегда рады помочь!',
    contactTelegram: 'Telegram: @tramplin_support',
    chatText: 'Чат соискателей',
    login: 'Войти',
    register: 'Регистрация',
    profile: 'Профиль',
    settings: 'Настройки',
    logout: 'Выйти'
  },
  en: {
    heroTitle: 'About',
    heroTitleSpan: 'Tramplin',
    heroDesc: 'A bridge between talented students and leading IT companies in Russia',
    missionTitle: 'Our mission',
    missionDesc: 'To create an ecosystem where every student and young professional can find their way in IT, and companies can access the best young talent. We believe that the right start to a career is a springboard to great achievements.',
    statYears: 'years of team experience',
    statCompanies: 'partner companies',
    statStudents: 'students on the platform',
    statSuccess: 'successful placements',
    valuesTitle: 'Our values',
    value1Title: 'Trust',
    value1Desc: 'We create a safe environment for students and companies by verifying every vacancy and every employer.',
    value2Title: 'Development',
    value2Desc: 'We help both professionals and companies grow by providing tools for career advancement.',
    value3Title: 'Community',
    value3Desc: 'We unite students, graduates, HR and IT professionals into a single community.',
    value4Title: 'Innovation',
    value4Desc: 'We constantly improve the platform, introducing new technologies and approaches.',
    howItWorksTitle: 'How it works',
    step1Title: 'Registration',
    step1Desc: 'Create a candidate or company profile in 5 minutes',
    step2Title: 'Search',
    step2Desc: 'Find suitable jobs, internships or mentorship programs',
    step3Title: 'Apply',
    step3Desc: 'Apply to interesting offers with one click',
    step4Title: 'Employment',
    step4Desc: 'Go through interviews and start your career in IT',
    audienceTitle: 'Who is the platform for',
    audienceStudents: 'Students',
    audienceStudentsDesc: 'Looking for an internship or your first job? We have hundreds of offers from leading IT companies.',
    studentsItem1: 'Internships with employment opportunity',
    studentsItem2: 'Mentorship programs from experts',
    studentsItem3: 'Career consultations and interview preparation',
    audienceEmployers: 'Employers',
    audienceEmployersDesc: 'Find the best young professionals for your team.',
    employersItem1: 'Access to a database of talented students',
    employersItem2: 'Posting vacancies and internships',
    employersItem3: 'Organizing events and hackathons',
    audienceUniversities: 'Universities',
    audienceUniversitiesDesc: 'Develop career opportunities for your students.',
    universitiesItem1: 'Access to employment statistics',
    universitiesItem2: 'Partnership with IT companies',
    universitiesItem3: 'Organization of events and meetings',
    teamTitle: 'Tramplin Team',
    contactTitle: 'Contact us',
    contactDesc: 'Have questions? We are always happy to help!',
    contactTelegram: 'Telegram: @tramplin_support',
    chatText: 'Chat',
    login: 'Login',
    register: 'Sign up',
    profile: 'Profile',
    settings: 'Settings',
    logout: 'Logout'
  }
};

function updateLanguage(lang) {
  currentLanguage = lang;
  const t = translations[lang];
  
  document.getElementById('heroTitle').innerHTML = `${t.heroTitle} <span>${t.heroTitleSpan}</span>`;
  document.getElementById('heroDesc').textContent = t.heroDesc;
  
  document.getElementById('missionTitle').textContent = t.missionTitle;
  document.getElementById('missionDesc').textContent = t.missionDesc;
  document.getElementById('statYears').textContent = t.statYears;
  document.getElementById('statCompanies').textContent = t.statCompanies;
  document.getElementById('statStudents').textContent = t.statStudents;
  document.getElementById('statSuccess').textContent = t.statSuccess;
  
  document.getElementById('valuesTitle').textContent = t.valuesTitle;
  document.getElementById('value1Title').textContent = t.value1Title;
  document.getElementById('value1Desc').textContent = t.value1Desc;
  document.getElementById('value2Title').textContent = t.value2Title;
  document.getElementById('value2Desc').textContent = t.value2Desc;
  document.getElementById('value3Title').textContent = t.value3Title;
  document.getElementById('value3Desc').textContent = t.value3Desc;
  document.getElementById('value4Title').textContent = t.value4Title;
  document.getElementById('value4Desc').textContent = t.value4Desc;
  
  document.getElementById('howItWorksTitle').textContent = t.howItWorksTitle;
  document.getElementById('step1Title').textContent = t.step1Title;
  document.getElementById('step1Desc').textContent = t.step1Desc;
  document.getElementById('step2Title').textContent = t.step2Title;
  document.getElementById('step2Desc').textContent = t.step2Desc;
  document.getElementById('step3Title').textContent = t.step3Title;
  document.getElementById('step3Desc').textContent = t.step3Desc;
  document.getElementById('step4Title').textContent = t.step4Title;
  document.getElementById('step4Desc').textContent = t.step4Desc;
  
  document.getElementById('audienceTitle').textContent = t.audienceTitle;
  document.getElementById('audienceStudents').textContent = t.audienceStudents;
  document.getElementById('audienceStudentsDesc').textContent = t.audienceStudentsDesc;
  document.getElementById('studentsItem1').textContent = t.studentsItem1;
  document.getElementById('studentsItem2').textContent = t.studentsItem2;
  document.getElementById('studentsItem3').textContent = t.studentsItem3;
  document.getElementById('audienceEmployers').textContent = t.audienceEmployers;
  document.getElementById('audienceEmployersDesc').textContent = t.audienceEmployersDesc;
  document.getElementById('employersItem1').textContent = t.employersItem1;
  document.getElementById('employersItem2').textContent = t.employersItem2;
  document.getElementById('employersItem3').textContent = t.employersItem3;
  document.getElementById('audienceUniversities').textContent = t.audienceUniversities;
  document.getElementById('audienceUniversitiesDesc').textContent = t.audienceUniversitiesDesc;
  document.getElementById('universitiesItem1').textContent = t.universitiesItem1;
  document.getElementById('universitiesItem2').textContent = t.universitiesItem2;
  document.getElementById('universitiesItem3').textContent = t.universitiesItem3;
  
  document.getElementById('teamTitle').textContent = t.teamTitle;
  
  document.getElementById('contactTitle').textContent = t.contactTitle;
  document.getElementById('contactDesc').textContent = t.contactDesc;
  document.getElementById('contactTelegram').textContent = t.contactTelegram;
  
  document.getElementById('chatText').textContent = t.chatText;
  document.getElementById('loginBtn').textContent = t.login;
  document.getElementById('registerBtn').textContent = t.register;
  document.getElementById('profileMenuItem').textContent = t.profile;
  document.getElementById('settingsMenuItem').textContent = t.settings;
  document.getElementById('logoutMenuItem').textContent = t.logout;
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

function switchToRegister() {
  closeModal('loginModal');
  openModal('registerModal');
}

function switchToLogin() {
  closeModal('registerModal');
  openModal('loginModal');
}

let currentStep = 1;
let selectedRole = null;
let verificationMethod = null;

window.selectRole = function(role) {
  selectedRole = role;
  document.getElementById('roleSeeker').classList.remove('selected');
  document.getElementById('roleEmployer').classList.remove('selected');
  document.getElementById('role' + role.charAt(0).toUpperCase() + role.slice(1)).classList.add('selected');
  document.getElementById('nextBtn').disabled = false;
};

window.nextStep = function() {
  if (currentStep === 1) {
    if (!selectedRole) { alert('Пожалуйста, выберите роль'); return; }
    document.getElementById('step1').style.display = 'none';
    document.getElementById('step2').style.display = 'block';
    if (selectedRole === 'seeker') {
      document.getElementById('seekerExtra').style.display = 'block';
      document.getElementById('employerExtra').style.display = 'none';
      document.getElementById('roleAlertText').textContent = 'Вы регистрируетесь как соискатель';
    } else {
      document.getElementById('employerExtra').style.display = 'block';
      document.getElementById('seekerExtra').style.display = 'none';
      document.getElementById('roleAlertText').textContent = 'Вы регистрируетесь как работодатель';
    }
    currentStep = 2;
  } else if (currentStep === 2) {
    if (!validateStep2()) return;
    completeRegistration();
  }
};

window.prevStep = function() {
  if (currentStep === 2) {
    document.getElementById('step2').style.display = 'none';
    document.getElementById('step1').style.display = 'block';
    currentStep = 1;
  }
};

function validateStep2() {
  const displayName = document.getElementById('displayName').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const confirm = document.getElementById('confirmPassword').value;
  if (!displayName || !email || !password || !confirm) {
    alert('Пожалуйста, заполните все обязательные поля'); return false;
  }
  if (password.length < 6) {
    alert('Пароль должен содержать минимум 6 символов'); return false;
  }
  if (password !== confirm) {
    alert('Пароли не совпадают'); return false;
  }
  if (!isValidEmail(email)) {
    alert('Введите корректный email адрес'); return false;
  }
  if (selectedRole === 'employer') {
    const companyName = document.getElementById('companyName').value;
    if (!companyName) { alert('Введите название компании'); return false; }
  }
  return true;
}

function isValidEmail(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }

window.selectVerificationMethod = function(method) {
  verificationMethod = method;
  document.querySelectorAll('.verification-method').forEach(m => m.classList.remove('selected'));
  event.currentTarget.classList.add('selected');
};

window.completeRegistration = function() {
  if (!document.getElementById('agreeTerms').checked) {
    alert('Необходимо согласиться с условиями использования'); return;
  }
  if (selectedRole === 'employer' && !verificationMethod) {
    alert('Пожалуйста, выберите способ верификации компании'); return;
  }
  const userData = {
    role: selectedRole,
    displayName: document.getElementById('displayName').value,
    email: document.getElementById('email').value
  };
  isLoggedIn = true;
  const avatar = document.getElementById('userAvatar');
  avatar.style.display = 'flex';
  avatar.innerHTML = userData.displayName.charAt(0).toUpperCase();
  document.getElementById('loginBtn').style.display = 'none';
  document.getElementById('registerBtn').style.display = 'none';
  alert(selectedRole === 'employer'
    ? 'Регистрация успешна! После верификации компании вы получите доступ к размещению вакансий.'
    : 'Регистрация успешна! Добро пожаловать на платформу!');
  closeModal('registerModal');
};

window.handleSocialLogin = function(provider) {
  alert(`Регистрация через ${provider}`);
  closeModal('registerModal');
};

function resetRegistrationForm() {
  currentStep = 1; selectedRole = null; verificationMethod = null;
  document.getElementById('step1').style.display = 'block';
  document.getElementById('step2').style.display = 'none';
  document.getElementById('roleSeeker').classList.remove('selected');
  document.getElementById('roleEmployer').classList.remove('selected');
  document.getElementById('nextBtn').disabled = true;
  const fields = ['displayName', 'email', 'password', 'confirmPassword', 'university', 'faculty', 'graduation', 'skills', 'companyName', 'companySite', 'inn', 'corpEmail'];
  fields.forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  document.getElementById('agreeTerms').checked = false;
}

document.addEventListener('DOMContentLoaded', () => {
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
  document.getElementById('registerBtn').addEventListener('click', () => openModal('registerModal'));
  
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
  
  const registerModal = document.getElementById('registerModal');
  if (registerModal) {
    const observer = new MutationObserver(mutations => {
      mutations.forEach(mutation => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class' && !registerModal.classList.contains('active')) {
          setTimeout(resetRegistrationForm, 300);
        }
      });
    });
    observer.observe(registerModal, { attributes: true });
  }
  
  updateLanguage('ru');
});