const faqData = [
  {
    id: 1,
    category: 'account',
    question: { ru: 'Как создать аккаунт на платформе?', en: 'How to create an account on the platform?' },
    answer: { ru: 'Для создания аккаунта нажмите кнопку "Регистрация" в правом верхнем углу. Выберите роль (соискатель или работодатель), заполните необходимые поля и подтвердите email. После этого вы сможете пользоваться всеми возможностями платформы.', en: 'To create an account, click the "Sign up" button in the top right corner. Choose your role (job seeker or employer), fill in the required fields, and confirm your email. After that, you will be able to use all platform features.' }
  },
  {
    id: 2,
    category: 'account',
    question: { ru: 'Как восстановить пароль, если я его забыл?', en: 'How to recover a forgotten password?' },
    answer: { ru: 'На странице входа нажмите ссылку "Забыли пароль?". Введите email, указанный при регистрации, и следуйте инструкциям в письме. Если письмо не приходит, проверьте папку "Спам" или обратитесь в службу поддержки.', en: 'On the login page, click the "Forgot password?" link. Enter the email you used during registration and follow the instructions in the email. If you don\'t receive the email, check your spam folder or contact support.' }
  },
  {
    id: 3,
    category: 'account',
    question: { ru: 'Можно ли изменить роль после регистрации?', en: 'Can I change my role after registration?' },
    answer: { ru: 'Да, вы можете изменить роль в настройках профиля. Для этого перейдите в раздел "Профиль" → "Настройки" и выберите новую роль. Обратите внимание, что некоторые данные могут быть перенесены автоматически.', en: 'Yes, you can change your role in profile settings. Go to "Profile" → "Settings" and select a new role. Note that some data may be transferred automatically.' }
  },
  {
    id: 4,
    category: 'vacancies',
    question: { ru: 'Как откликнуться на вакансию?', en: 'How to apply for a vacancy?' },
    answer: { ru: 'Нажмите на карточку интересующей вакансии, чтобы открыть подробную информацию. Затем нажмите кнопку "Откликнуться". Если вы не авторизованы, система предложит войти в аккаунт. После отклика вы получите уведомление на email.', en: 'Click on the vacancy card to view details. Then click the "Apply" button. If you are not logged in, the system will prompt you to log in. After applying, you will receive a notification by email.' }
  },
  {
    id: 5,
    category: 'vacancies',
    question: { ru: 'Можно ли сохранить вакансию в избранное?', en: 'Can I save a vacancy to favorites?' },
    answer: { ru: 'Да, на каждой карточке вакансии есть кнопка с сердечком. Нажмите на неё, чтобы добавить вакансию в избранное. Все сохранённые вакансии доступны в разделе "Избранное" вашего профиля.', en: 'Yes, each vacancy card has a heart button. Click it to add the vacancy to favorites. All saved vacancies are available in the "Favorites" section of your profile.' }
  },
  {
    id: 6,
    category: 'vacancies',
    question: { ru: 'Как узнать статус моего отклика?', en: 'How to check the status of my application?' },
    answer: { ru: 'Статус отклика можно отслеживать в разделе "История откликов" вашего профиля. Там отображается текущий статус: "На рассмотрении", "Приглашение на собеседование", "Отказ" или "Принят".', en: 'Application status can be tracked in the "Application History" section of your profile. It shows the current status: "Under review", "Interview invitation", "Rejected", or "Accepted".' }
  },
  {
    id: 7,
    category: 'internship',
    question: { ru: 'Кто может участвовать в стажировках?', en: 'Who can participate in internships?' },
    answer: { ru: 'Стажировки доступны для студентов 3-4 курсов, магистрантов и выпускников последних лет. Условия могут отличаться в зависимости от компании. Подробности указаны в описании каждой стажировки.', en: 'Internships are available for 3rd-4th year students, master\'s students, and recent graduates. Conditions may vary depending on the company. Details are provided in each internship description.' }
  },
  {
    id: 8,
    category: 'internship',
    question: { ru: 'Стажировки оплачиваются?', en: 'Are internships paid?' },
    answer: { ru: 'Большинство стажировок на платформе являются оплачиваемыми. Информация о зарплате всегда указана в карточке стажировки. Если зарплата не указана, вы можете уточнить этот вопрос у работодателя.', en: 'Most internships on the platform are paid. Salary information is always provided in the internship card. If salary is not specified, you can ask the employer directly.' }
  },
  {
    id: 9,
    category: 'mentorship',
    question: { ru: 'Что такое менторство и как оно работает?', en: 'What is mentorship and how does it work?' },
    answer: { ru: 'Менторство — это программа индивидуального наставничества от опытных IT-специалистов. Вы получаете персонального ментора, который помогает с развитием навыков, code review, подготовкой к собеседованиям и карьерными консультациями.', en: 'Mentorship is an individual mentoring program from experienced IT professionals. You get a personal mentor who helps with skill development, code review, interview preparation, and career consultations.' }
  },
  {
    id: 10,
    category: 'mentorship',
    question: { ru: 'Менторство бесплатное?', en: 'Is mentorship free?' },
    answer: { ru: 'Да, все программы менторства на платформе Трамплин бесплатны для участников. Компании и эксперты предоставляют свои знания и время, чтобы помочь начинающим специалистам войти в IT.', en: 'Yes, all mentorship programs on the Tramplin platform are free for participants. Companies and experts provide their knowledge and time to help beginners enter IT.' }
  },
  {
    id: 11,
    category: 'employer',
    question: { ru: 'Как разместить вакансию на платформе?', en: 'How to post a vacancy on the platform?' },
    answer: { ru: 'Для размещения вакансии необходимо зарегистрироваться как работодатель, заполнить профиль компании и пройти верификацию. После этого в личном кабинете станет доступна кнопка "Разместить вакансию".', en: 'To post a vacancy, you need to register as an employer, fill out your company profile, and complete verification. After that, the "Post vacancy" button will become available in your personal account.' }
  },
  {
    id: 12,
    category: 'employer',
    question: { ru: 'Сколько стоит размещение вакансии?', en: 'How much does it cost to post a vacancy?' },
    answer: { ru: 'В настоящее время размещение вакансий и стажировок на платформе Трамплин осуществляется бесплатно. Мы стремимся поддерживать доступность для компаний любого размера.', en: 'Currently, posting vacancies and internships on the Tramplin platform is free. We strive to maintain accessibility for companies of any size.' }
  },
  {
    id: 13,
    category: 'employer',
    question: { ru: 'Как найти подходящих кандидатов?', en: 'How to find suitable candidates?' },
    answer: { ru: 'В разделе "Поиск кандидатов" вы можете фильтровать соискателей по навыкам, образованию, опыту и другим параметрам. Также вы можете получать уведомления о новых подходящих кандидатах.', en: 'In the "Candidate Search" section, you can filter job seekers by skills, education, experience, and other parameters. You can also receive notifications about new suitable candidates.' }
  }
];

let currentLanguage = 'ru';
let isLoggedIn = false;
let currentCategory = 'all';
let searchTerm = '';

const translations = {
  ru: {
    navOpportunities: 'Все возможности',
    navAbout: 'О платформе',
    chatText: 'Чат соискателей',
    login: 'Войти',
    register: 'Регистрация',
    profile: 'Профиль',
    settings: 'Настройки',
    logout: 'Выйти',
    loginTitle: 'Вход в аккаунт',
    loginSubtitle: 'Войдите, чтобы продолжить',
    tabEmail: 'Почта',
    tabPhone: 'Телефон',
    emailLabel: 'Email',
    phoneLabel: 'Номер телефона',
    passwordLabel: 'Пароль',
    rememberMe: 'Запомнить меня',
    forgotPassword: 'Забыли пароль?',
    loginBtn: 'Войти',
    or: 'или',
    noAccount: 'Нет аккаунта?',
    registerLink: 'Зарегистрироваться',
    registerTitle: 'Создать аккаунт',
    registerSubtitle: 'Присоединяйтесь к сообществу IT-специалистов и компаний',
    selectRoleTitle: 'Выберите вашу роль на платформе',
    roleSeekerTitle: 'Соискатель',
    roleSeekerDesc: 'Ищу работу, стажировку или менторство. Хочу развиваться в IT и находить новые возможности.',
    roleEmployerTitle: 'Работодатель',
    roleEmployerDesc: 'Представляю компанию. Хочу размещать вакансии, находить таланты и проводить мероприятия.',
    continueBtn: 'Продолжить',
    roleAlertSeeker: 'Вы регистрируетесь как соискатель',
    roleAlertEmployer: 'Вы регистрируетесь как работодатель',
    displayNameLabel: 'Отображаемое имя',
    displayNamePlaceholder: 'Как к вам обращаться?',
    emailLabelReg: 'Адрес электронной почты',
    passwordLabelReg: 'Пароль',
    confirmPasswordLabel: 'Подтверждение пароля',
    extraInfoTitle: 'Дополнительная информация',
    universityLabel: 'Вуз',
    universityPlaceholder: 'Например, МГУ им. Ломоносова',
    facultyLabel: 'Факультет',
    facultyPlaceholder: 'Например, ВМК',
    graduationLabel: 'Курс / Год выпуска',
    graduationPlaceholder: '4 курс / 2025',
    skillsLabel: 'Основные навыки',
    skillsPlaceholder: 'Например, React, Python, SQL',
    companyInfoTitle: 'Информация о компании',
    companyNameLabel: 'Название компании',
    companyNamePlaceholder: 'ООО «Пример»',
    companySiteLabel: 'Сайт компании',
    innLabel: 'ИНН',
    corpEmailLabel: 'Корпоративная почта',
    agreeTerms: 'Я соглашаюсь с <a href="#">условиями использования</a> и <a href="#">политикой конфиденциальности</a>',
    backBtn: 'Назад',
    registerBtn: 'Зарегистрироваться',
    haveAccount: 'Уже есть аккаунт?',
    loginLink: 'Войти',
    faqTitle: 'Часто задаваемые вопросы',
    faqSubtitle: 'Ответы на самые популярные вопросы о платформе Трамплин',
    catAll: 'Все вопросы',
    catAccount: 'Аккаунт',
    catVacancies: 'Вакансии',
    catInternship: 'Стажировки',
    catMentorship: 'Менторство',
    catEmployer: 'Работодателям',
    searchPlaceholder: 'Поиск по вопросам...',
    contactTitle: 'Не нашли ответ на свой вопрос?',
    contactDesc: 'Свяжитесь с нашей службой поддержки, и мы поможем вам!',
    contactBtn: 'Связаться с поддержкой',
    noResults: 'Ничего не найдено',
    noResultsHint: 'Попробуйте изменить поисковый запрос',
    footerDesc: 'Карьерная платформа для студентов и выпускников в сфере IT.',
    footerJobSeekers: 'Соискателям',
    footerVacancies: 'Вакансии',
    footerInternships: 'Стажировки',
    footerMentorship: 'Менторство',
    footerEmployers: 'Работодателям',
    footerPostVacancy: 'Разместить вакансию',
    footerSearchCandidates: 'Поиск кандидатов',
    footerUniversities: 'Вузам',
    footerPartnership: 'Партнёрство',
    footerStatistics: 'Статистика',
    footerSupport: 'Поддержка',
    footerFaq: 'FAQ',
    copyright: '© 2026 Трамплин. Все права защищены.'
  },
  en: {
    navOpportunities: 'All opportunities',
    navAbout: 'About platform',
    chatText: 'Chat',
    login: 'Login',
    register: 'Sign up',
    profile: 'Profile',
    settings: 'Settings',
    logout: 'Logout',
    loginTitle: 'Login',
    loginSubtitle: 'Log in to continue',
    tabEmail: 'Email',
    tabPhone: 'Phone',
    emailLabel: 'Email',
    phoneLabel: 'Phone number',
    passwordLabel: 'Password',
    rememberMe: 'Remember me',
    forgotPassword: 'Forgot password?',
    loginBtn: 'Login',
    or: 'or',
    noAccount: "Don't have an account?",
    registerLink: 'Sign up',
    registerTitle: 'Create account',
    registerSubtitle: 'Join the community of IT professionals and companies',
    selectRoleTitle: 'Choose your role on the platform',
    roleSeekerTitle: 'Job Seeker',
    roleSeekerDesc: 'Looking for a job, internship or mentorship. I want to grow in IT and find new opportunities.',
    roleEmployerTitle: 'Employer',
    roleEmployerDesc: 'I represent a company. I want to post vacancies, find talents and organize events.',
    continueBtn: 'Continue',
    roleAlertSeeker: 'You are registering as a job seeker',
    roleAlertEmployer: 'You are registering as an employer',
    displayNameLabel: 'Display name',
    displayNamePlaceholder: 'How should we call you?',
    emailLabelReg: 'Email address',
    passwordLabelReg: 'Password',
    confirmPasswordLabel: 'Confirm password',
    extraInfoTitle: 'Additional information',
    universityLabel: 'University',
    universityPlaceholder: 'e.g., Moscow State University',
    facultyLabel: 'Faculty',
    facultyPlaceholder: 'e.g., Computer Science',
    graduationLabel: 'Year of study / Graduation',
    graduationPlaceholder: '4th year / 2025',
    skillsLabel: 'Key skills',
    skillsPlaceholder: 'e.g., React, Python, SQL',
    companyInfoTitle: 'Company information',
    companyNameLabel: 'Company name',
    companyNamePlaceholder: 'Example LLC',
    companySiteLabel: 'Company website',
    innLabel: 'Tax ID',
    corpEmailLabel: 'Corporate email',
    agreeTerms: 'I agree to the <a href="#">Terms of Use</a> and <a href="#">Privacy Policy</a>',
    backBtn: 'Back',
    registerBtn: 'Sign up',
    haveAccount: 'Already have an account?',
    loginLink: 'Login',
    faqTitle: 'Frequently Asked Questions',
    faqSubtitle: 'Answers to the most popular questions about the Tramplin platform',
    catAll: 'All questions',
    catAccount: 'Account',
    catVacancies: 'Vacancies',
    catInternship: 'Internships',
    catMentorship: 'Mentorship',
    catEmployer: 'Employers',
    searchPlaceholder: 'Search questions...',
    contactTitle: "Didn't find the answer?",
    contactDesc: 'Contact our support team and we will help you!',
    contactBtn: 'Contact support',
    noResults: 'Nothing found',
    noResultsHint: 'Try changing your search query',
    footerDesc: 'Career platform for students and graduates in IT.',
    footerJobSeekers: 'Job seekers',
    footerVacancies: 'Vacancies',
    footerInternships: 'Internships',
    footerMentorship: 'Mentorship',
    footerEmployers: 'Employers',
    footerPostVacancy: 'Post a vacancy',
    footerSearchCandidates: 'Search candidates',
    footerUniversities: 'Universities',
    footerPartnership: 'Partnership',
    footerStatistics: 'Statistics',
    footerSupport: 'Support',
    footerFaq: 'FAQ',
    copyright: '© 2026 Tramplin. All rights reserved.'
  }
};

function updateLanguage(lang) {
  currentLanguage = lang;
  const t = translations[lang];
  
  document.querySelector('.nav-link-opportunities').textContent = t.navOpportunities;
  document.querySelector('.nav-link-about').textContent = t.navAbout;
  document.getElementById('chatText').textContent = t.chatText;
  document.getElementById('loginBtn').textContent = t.login;
  document.getElementById('registerBtn').textContent = t.register;
  document.getElementById('profileMenuItem').textContent = t.profile;
  document.getElementById('settingsMenuItem').textContent = t.settings;
  document.getElementById('logoutMenuItem').textContent = t.logout;
  
  document.getElementById('loginTitle').textContent = t.loginTitle;
  document.getElementById('loginSubtitle').textContent = t.loginSubtitle;
  document.getElementById('loginEmailTab').textContent = t.tabEmail;
  document.getElementById('loginPhoneTab').textContent = t.tabPhone;
  document.getElementById('loginEmailLabel').textContent = t.emailLabel;
  document.getElementById('loginPhoneLabel').textContent = t.phoneLabel;
  document.getElementById('loginPasswordLabel').textContent = t.passwordLabel;
  document.getElementById('rememberText').textContent = t.rememberMe;
  document.getElementById('forgotPassword').textContent = t.forgotPassword;
  document.getElementById('loginSubmit').textContent = t.loginBtn;
  document.getElementById('orText').textContent = t.or;
  document.getElementById('noAccountText').textContent = t.noAccount;
  document.getElementById('registerLink').textContent = t.registerLink;
  
  document.getElementById('registerTitle').textContent = t.registerTitle;
  document.getElementById('registerSubtitle').textContent = t.registerSubtitle;
  document.getElementById('selectRoleTitle').textContent = t.selectRoleTitle;
  document.getElementById('roleSeekerTitle').textContent = t.roleSeekerTitle;
  document.getElementById('roleSeekerDesc').textContent = t.roleSeekerDesc;
  document.getElementById('roleEmployerTitle').textContent = t.roleEmployerTitle;
  document.getElementById('roleEmployerDesc').textContent = t.roleEmployerDesc;
  document.getElementById('nextBtn').textContent = t.continueBtn;
  if (selectedRole === 'seeker') {
    document.getElementById('roleAlertText').textContent = t.roleAlertSeeker;
  } else if (selectedRole === 'employer') {
    document.getElementById('roleAlertText').textContent = t.roleAlertEmployer;
  }
  document.getElementById('displayNameLabel').textContent = t.displayNameLabel;
  document.getElementById('displayName').placeholder = t.displayNamePlaceholder;
  document.getElementById('emailLabel').textContent = t.emailLabelReg;
  document.getElementById('passwordLabel').textContent = t.passwordLabelReg;
  document.getElementById('confirmPasswordLabel').textContent = t.confirmPasswordLabel;
  document.getElementById('extraInfoTitle').textContent = t.extraInfoTitle;
  document.getElementById('universityLabel').textContent = t.universityLabel;
  document.getElementById('university').placeholder = t.universityPlaceholder;
  document.getElementById('facultyLabel').textContent = t.facultyLabel;
  document.getElementById('faculty').placeholder = t.facultyPlaceholder;
  document.getElementById('graduationLabel').textContent = t.graduationLabel;
  document.getElementById('graduation').placeholder = t.graduationPlaceholder;
  document.getElementById('skillsLabel').textContent = t.skillsLabel;
  document.getElementById('skills').placeholder = t.skillsPlaceholder;
  document.getElementById('companyInfoTitle').textContent = t.companyInfoTitle;
  document.getElementById('companyNameLabel').textContent = t.companyNameLabel;
  document.getElementById('companyName').placeholder = t.companyNamePlaceholder;
  document.getElementById('companySiteLabel').textContent = t.companySiteLabel;
  document.getElementById('innLabel').textContent = t.innLabel;
  document.getElementById('corpEmailLabel').textContent = t.corpEmailLabel;
  document.getElementById('agreeTermsLabel').innerHTML = t.agreeTerms;
  document.getElementById('backBtn').textContent = t.backBtn;
  document.getElementById('registerSubmitBtn').textContent = t.registerBtn;
  document.getElementById('orTextRegister').textContent = t.or;
  document.getElementById('haveAccountText').textContent = t.haveAccount;
  document.getElementById('loginLinkText').textContent = t.loginLink;
  
  document.getElementById('faqTitle').textContent = t.faqTitle;
  document.getElementById('faqSubtitle').textContent = t.faqSubtitle;
  document.getElementById('catAll').textContent = t.catAll;
  document.getElementById('catAccount').textContent = t.catAccount;
  document.getElementById('catVacancies').textContent = t.catVacancies;
  document.getElementById('catInternship').textContent = t.catInternship;
  document.getElementById('catMentorship').textContent = t.catMentorship;
  document.getElementById('catEmployer').textContent = t.catEmployer;
  document.getElementById('faqSearch').placeholder = t.searchPlaceholder;
  document.getElementById('contactTitle').textContent = t.contactTitle;
  document.getElementById('contactDesc').textContent = t.contactDesc;
  document.getElementById('contactSupportBtn').textContent = t.contactBtn;
  
  document.getElementById('footerDesc').textContent = t.footerDesc;
  document.getElementById('footerJobSeekers').textContent = t.footerJobSeekers;
  document.getElementById('footerVacancies').textContent = t.footerVacancies;
  document.getElementById('footerInternships').textContent = t.footerInternships;
  document.getElementById('footerMentorship').textContent = t.footerMentorship;
  document.getElementById('footerEmployers').textContent = t.footerEmployers;
  document.getElementById('footerPostVacancy').textContent = t.footerPostVacancy;
  document.getElementById('footerSearchCandidates').textContent = t.footerSearchCandidates;
  document.getElementById('footerUniversities').textContent = t.footerUniversities;
  document.getElementById('footerPartnership').textContent = t.footerPartnership;
  document.getElementById('footerStatistics').textContent = t.footerStatistics;
  document.getElementById('footerSupport').textContent = t.footerSupport;
  document.getElementById('footerFaq').textContent = t.footerFaq;
  document.getElementById('copyright').textContent = t.copyright;
  
  renderFaq();
}

function filterFaq() {
  return faqData.filter(item => {
    if (currentCategory !== 'all' && item.category !== currentCategory) {
      return false;
    }
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      const questionText = item.question[currentLanguage].toLowerCase();
      const answerText = item.answer[currentLanguage].toLowerCase();
      return questionText.includes(term) || answerText.includes(term);
    }
    return true;
  });
}

function renderFaq() {
  const container = document.getElementById('faqList');
  const filtered = filterFaq();
  const t = translations[currentLanguage];
  
  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="no-results">
        <i data-lucide="search"></i>
        <p>${t.noResults}</p>
        <span>${t.noResultsHint}</span>
      </div>
    `;
    if (window.lucide) lucide.createIcons();
    return;
  }
  
  container.innerHTML = filtered.map(item => `
    <div class="faq-item" data-id="${item.id}">
      <div class="faq-question">
        <h3>${item.question[currentLanguage]}</h3>
        <i data-lucide="chevron-down"></i>
      </div>
      <div class="faq-answer">
        <p>${item.answer[currentLanguage]}</p>
      </div>
    </div>
  `).join('');
  
  if (window.lucide) lucide.createIcons();
  
  document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      item.classList.toggle('open');
    });
  });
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
  const t = translations[currentLanguage];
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
  const t = translations[currentLanguage];
  if (currentStep === 1) {
    if (!selectedRole) {
      alert(currentLanguage === 'ru' ? 'Пожалуйста, выберите роль' : 'Please select a role');
      return;
    }
    document.getElementById('step1').style.display = 'none';
    document.getElementById('step2').style.display = 'block';
    if (selectedRole === 'seeker') {
      document.getElementById('seekerExtra').style.display = 'block';
      document.getElementById('employerExtra').style.display = 'none';
      document.getElementById('roleAlertText').textContent = t.roleAlertSeeker;
    } else {
      document.getElementById('employerExtra').style.display = 'block';
      document.getElementById('seekerExtra').style.display = 'none';
      document.getElementById('roleAlertText').textContent = t.roleAlertEmployer;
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
    alert(currentLanguage === 'ru' ? 'Пожалуйста, заполните все обязательные поля' : 'Please fill in all required fields');
    return false;
  }
  if (password.length < 6) {
    alert(currentLanguage === 'ru' ? 'Пароль должен содержать минимум 6 символов' : 'Password must be at least 6 characters');
    return false;
  }
  if (password !== confirm) {
    alert(currentLanguage === 'ru' ? 'Пароли не совпадают' : 'Passwords do not match');
    return false;
  }
  if (!isValidEmail(email)) {
    alert(currentLanguage === 'ru' ? 'Введите корректный email адрес' : 'Please enter a valid email address');
    return false;
  }
  if (selectedRole === 'employer') {
    const companyName = document.getElementById('companyName').value;
    if (!companyName) {
      alert(currentLanguage === 'ru' ? 'Введите название компании' : 'Please enter company name');
      return false;
    }
  }
  return true;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

window.selectVerificationMethod = function(method) {
  verificationMethod = method;
  document.querySelectorAll('.verification-method').forEach(m => m.classList.remove('selected'));
  event.currentTarget.classList.add('selected');
};

window.completeRegistration = function() {
  if (!document.getElementById('agreeTerms').checked) {
    alert(currentLanguage === 'ru' ? 'Необходимо согласиться с условиями использования' : 'You must agree to the terms of use');
    return;
  }
  if (selectedRole === 'employer' && !verificationMethod) {
    alert(currentLanguage === 'ru' ? 'Пожалуйста, выберите способ верификации компании' : 'Please select a company verification method');
    return;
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
    ? (currentLanguage === 'ru' ? 'Регистрация успешна! После верификации компании вы получите доступ к размещению вакансий.' : 'Registration successful! After company verification, you will get access to posting vacancies.')
    : (currentLanguage === 'ru' ? 'Регистрация успешна! Добро пожаловать на платформу!' : 'Registration successful! Welcome to the platform!'));
  closeModal('registerModal');
};

window.handleSocialLogin = function(provider) {
  alert(currentLanguage === 'ru' ? `Регистрация через ${provider}` : `Registration via ${provider}`);
  closeModal('registerModal');
};

function resetRegistrationForm() {
  currentStep = 1;
  selectedRole = null;
  verificationMethod = null;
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
  renderFaq();
  
  document.querySelectorAll('.category-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.dataset.category;
      renderFaq();
    });
  });
  
  const searchInput = document.getElementById('faqSearch');
  searchInput.addEventListener('input', (e) => {
    searchTerm = e.target.value;
    renderFaq();
  });
  
  document.getElementById('contactSupportBtn').addEventListener('click', () => {
    alert(currentLanguage === 'ru' ? 'Свяжитесь с нами по email: support@tramplin.ru' : 'Contact us at: support@tramplin.ru');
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