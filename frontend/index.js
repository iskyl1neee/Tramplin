let opportunities = [
  { id: 1, type: 'vacancy', company: 'Яндекс', location: 'Москва', locationType: 'hybrid', title: { ru: 'Frontend Developer (React)', en: 'Frontend Developer (React)' }, description: { ru: 'Разработка и поддержка веб-интерфейсов для сервисов Яндекса. Работа в команде профессионалов над высоконагруженными проектами.', en: 'Development and maintenance of web interfaces for Yandex services. Work in a team of professionals on high-load projects.' }, salary: '200 000 — 350 000 ₽', salaryNum: [200000, 350000], tags: ['React', 'TypeScript', 'Redux', 'JavaScript'], experience: 'middle', date: { ru: 'Опубликовано 2 дня назад', en: 'Posted 2 days ago' }, coords: [55.751244, 37.618423], logo: 'Я', remote: false },
  { id: 2, type: 'internship', company: 'VK', location: 'Санкт-Петербург', locationType: 'office', title: { ru: 'Backend Intern (Python)', en: 'Backend Intern (Python)' }, description: { ru: 'Летняя стажировка для студентов 3-4 курсов. Реальные задачи, опытные наставники, возможность получить оффер.', en: 'Summer internship for 3-4 year students. Real tasks, experienced mentors, opportunity to get an offer.' }, salary: '60 000 — 80 000 ₽', salaryNum: [60000, 80000], tags: ['Python', 'Django', 'PostgreSQL', 'Docker'], experience: 'noexp', date: { ru: 'Опубликовано вчера', en: 'Posted yesterday' }, coords: [59.934280, 30.335099], logo: 'V', remote: false },
  { id: 3, type: 'mentorship', company: 'Тинькофф', location: 'Удалённо', locationType: 'remote', title: { ru: 'Программа менторства для Data Scientists', en: 'Mentorship Program for Data Scientists' }, description: { ru: '6-недельная программа с персональным ментором из команды ML Тинькофф. Разбор проектов, code review, карьерные консультации.', en: '6-week program with a personal mentor from Tinkoff ML team. Project reviews, code review, career consultations.' }, salary: null, salaryNum: null, tags: ['Machine Learning', 'Python', 'Data Science', 'ML'], experience: 'junior', date: { ru: 'Старт: 15 февраля', en: 'Start: February 15' }, coords: [55.755819, 37.617644], logo: 'Т', remote: true },
  { id: 4, type: 'vacancy', company: 'Ozon', location: 'Москва', locationType: 'remote', title: { ru: 'Backend Developer (Go)', en: 'Backend Developer (Go)' }, description: { ru: 'Разработка высоконагруженных сервисов для Ozon. Работа с микросервисной архитектурой.', en: 'Development of high-load services for Ozon. Working with microservice architecture.' }, salary: '250 000 — 400 000 ₽', salaryNum: [250000, 400000], tags: ['Go', 'PostgreSQL', 'Kafka', 'Docker'], experience: 'middle', date: { ru: 'Опубликовано 1 неделю назад', en: 'Posted 1 week ago' }, coords: [55.751244, 37.618423], logo: 'O', remote: true },
  { id: 5, type: 'vacancy', company: 'Wildberries', location: 'Москва', locationType: 'office', title: { ru: 'Java Developer', en: 'Java Developer' }, description: { ru: 'Разработка backend-сервисов для маркетплейса Wildberries. Оптимизация производительности.', en: 'Development of backend services for Wildberries marketplace. Performance optimization.' }, salary: '220 000 — 380 000 ₽', salaryNum: [220000, 380000], tags: ['Java', 'Spring', 'Hibernate', 'Maven'], experience: 'middle', date: { ru: 'Опубликовано 3 дня назад', en: 'Posted 3 days ago' }, coords: [55.751244, 37.618423], logo: 'W', remote: false },
  { id: 6, type: 'internship', company: 'Тинькофф', location: 'Москва', locationType: 'hybrid', title: { ru: 'Frontend Intern (React)', en: 'Frontend Intern (React)' }, description: { ru: 'Стажировка в команде разработки клиентской части Tinkoff. Работа с современным стеком.', en: 'Internship in Tinkoff frontend development team. Working with modern stack.' }, salary: '50 000 — 70 000 ₽', salaryNum: [50000, 70000], tags: ['React', 'TypeScript', 'Redux', 'JavaScript'], experience: 'noexp', date: { ru: 'Опубликовано 4 дня назад', en: 'Posted 4 days ago' }, coords: [55.755819, 37.617644], logo: 'Т', remote: false },
  { id: 7, type: 'internship', company: 'Яндекс', location: 'Москва', locationType: 'office', title: { ru: 'Machine Learning Intern', en: 'Machine Learning Intern' }, description: { ru: 'Стажировка в команде ML Яндекса. Работа над алгоритмами рекомендаций и ранжирования.', en: 'Internship in Yandex ML team. Working on recommendation and ranking algorithms.' }, salary: '70 000 — 90 000 ₽', salaryNum: [70000, 90000], tags: ['Python', 'ML', 'PyTorch', 'Scikit-learn'], experience: 'junior', date: { ru: 'Опубликовано 1 неделю назад', en: 'Posted 1 week ago' }, coords: [55.751244, 37.618423], logo: 'Я', remote: false },
  { id: 8, type: 'mentorship', company: 'Яндекс', location: 'Удалённо', locationType: 'remote', title: { ru: 'Менторство для Frontend-разработчиков', en: 'Mentorship for Frontend Developers' }, description: { ru: 'Персональное менторство от senior-разработчиков Яндекса. Помощь в развитии, code review, карьерные консультации.', en: 'Personal mentorship from Yandex senior developers. Help in development, code review, career consultations.' }, salary: null, salaryNum: null, tags: ['JavaScript', 'React', 'TypeScript', 'Frontend'], experience: 'middle', date: { ru: 'Старт: 1 марта', en: 'Start: March 1' }, coords: [55.751244, 37.618423], logo: 'Я', remote: true },
  { id: 9, type: 'mentorship', company: 'VK', location: 'Удалённо', locationType: 'remote', title: { ru: 'Наставничество для iOS-разработчиков', en: 'Mentorship for iOS Developers' }, description: { ru: 'Программа наставничества от ведущих iOS-разработчиков VK. Разбор реальных проектов, помощь в трудоустройстве.', en: 'Mentorship program from VK leading iOS developers. Real project reviews, job placement assistance.' }, salary: null, salaryNum: null, tags: ['Swift', 'iOS', 'SwiftUI', 'UIKit'], experience: 'middle', date: { ru: 'Старт: 10 марта', en: 'Start: March 10' }, coords: [59.934280, 30.335099], logo: 'V', remote: true }
];

let currentFilter = 'all';
let currentLanguage = 'ru';
let isLoggedIn = false;
let map;
let placemarks = [];
let placemarksById = {};
let candidatePreview = [];
let filters = {
  remote: false,
  office: false,
  hybrid: false,
  salaryMin: null,
  salaryMax: null,
  languages: [],
  experience: []
};

function isSignupOpportunity(type) {
  return type === 'mentorship' || type === 'career_event';
}

function getOpportunityTypeMeta(type, language = currentLanguage) {
  const meta = {
    vacancy: { color: '#10B981', softColor: 'rgba(16,185,129,0.2)', icon: '💼', ru: 'Вакансия', en: 'Vacancy' },
    internship: { color: '#F59E0B', softColor: 'rgba(245,158,11,0.2)', icon: '🎓', ru: 'Стажировка', en: 'Internship' },
    mentorship: { color: '#8B5CF6', softColor: 'rgba(139,92,246,0.2)', icon: '👥', ru: 'Менторство', en: 'Mentorship' },
    career_event: { color: '#EF4444', softColor: 'rgba(239,68,68,0.18)', icon: '📅', ru: 'Мероприятие', en: 'Event' },
  };
  const resolved = meta[type] || meta.vacancy;
  return { ...resolved, label: language === 'ru' ? resolved.ru : resolved.en };
}

function normalizeOpportunityFromApi(item) {
  const salaryRange = parseSalaryRange(item.salary || '');
  const tags = Array.isArray(item.tags) ? item.tags : [];
  const locationType = item.locationType || 'remote';
  return {
    id: item.id,
    ownerId: item.owner_id,
    type: item.type,
    company: item.company || '\u041a\u043e\u043c\u043f\u0430\u043d\u0438\u044f',
    location: item.location || '\u0423\u0434\u0430\u043b\u0435\u043d\u043d\u043e',
    locationType,
    title: { ru: item.title || '\u0412\u0430\u043a\u0430\u043d\u0441\u0438\u044f', en: item.title || 'Vacancy' },
    description: {
      ru: item.fullDesc || '\u041e\u043f\u0438\u0441\u0430\u043d\u0438\u0435 \u043d\u0435 \u0443\u043a\u0430\u0437\u0430\u043d\u043e.',
      en: item.fullDesc || 'No description provided.',
    },
    salary: item.salary || '',
    salaryNum: salaryRange,
    tags,
    experience: item.experience || 'junior',
    date: {
      ru: formatPublishedDate(item.created_at, 'ru'),
      en: formatPublishedDate(item.created_at, 'en'),
    },
    coords: Array.isArray(item.coords) && item.coords.length === 2 ? item.coords : [55.751244, 37.618423],
    logo: (item.company || 'C').trim().charAt(0).toUpperCase(),
    remote: locationType === 'remote',
    fullDesc: {
      ru: item.fullDesc || '',
      en: item.fullDesc || '',
    },
    requirements: {
      ru: Array.isArray(item.requirements) ? item.requirements : [],
      en: Array.isArray(item.requirements) ? item.requirements : [],
    },
    conditions: {
      ru: Array.isArray(item.conditions) ? item.conditions : [],
      en: Array.isArray(item.conditions) ? item.conditions : [],
    },
  };
}

function formatPublishedDate(value, language = 'ru') {
  if (!value) {
    return language === 'ru' ? '\u041e\u043f\u0443\u0431\u043b\u0438\u043a\u043e\u0432\u0430\u043d\u043e \u043d\u0435\u0434\u0430\u0432\u043d\u043e' : 'Posted recently';
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return language === 'ru' ? '\u041e\u043f\u0443\u0431\u043b\u0438\u043a\u043e\u0432\u0430\u043d\u043e \u043d\u0435\u0434\u0430\u0432\u043d\u043e' : 'Posted recently';
  }

  if (language === 'ru') {
    return '\u041e\u043f\u0443\u0431\u043b\u0438\u043a\u043e\u0432\u0430\u043d\u043e ' + parsed.toLocaleDateString('ru-RU');
  }

  return 'Published ' + parsed.toLocaleDateString('en-GB');
}

function formatSalaryDisplay(value, language = 'ru') {
  if (!value) {
    return language === 'ru' ? 'По договоренности' : 'Negotiable';
  }

  const source = String(value);
  const numbers = source.match(/\d+/g)?.map(Number) || [];
  if (!numbers.length) {
    return source;
  }

  const locale = language === 'ru' ? 'ru-RU' : 'en-US';
  const formatted = numbers.map((item) => item.toLocaleString(locale));

  if (source.includes('-') || source.includes('—')) {
    return language === 'ru'
      ? `${formatted[0]} - ${formatted[1] ?? formatted[0]} ₽`
      : `${formatted[0]} - ${formatted[1] ?? formatted[0]} RUB`;
  }

  return language === 'ru' ? `${formatted[0]} ₽` : `${formatted[0]} RUB`;
}

async function loadLiveOpportunities() {
  try {
    const response = await fetch('/opportunities');
    if (!response.ok) {
      opportunities = [];
      return false;
    }
    const data = await response.json().catch(() => ({}));
    const items = Array.isArray(data.items) ? data.items : [];
    opportunities = items.map(normalizeOpportunityFromApi);
    return true;
  } catch {
    opportunities = [];
    return false;
  }
}

function parseSalaryRange(value) {
  if (!value) return null;
  const numbers = String(value).match(/\d+/g)?.map(Number) || [];
  if (numbers.length >= 2) return [numbers[0], numbers[1]];
  if (numbers.length === 1) return [numbers[0], numbers[0]];
  return null;
}

const translations = {
  ru: {
    logo: 'Трамплин',
    navVacancies: 'Вакансии',
    navCandidates: 'Найти кандидата',
    navAbout: 'О платформе',
    chatButton: 'Чат соискателей',
    login: 'Войти',
    register: 'Регистрация',
    heroBadge: 'Новая эра карьерных возможностей',
    heroTitle1: 'Найди',
    heroTitle2: 'IT-карьеру',
    heroTitle3: 'своей мечты',
    heroDescription: 'Вакансии, стажировки, менторство и карьерные мероприятия от ведущих IT-компаний России на одной платформе',
    statVacancies: 'Активных вакансий',
    statCompanies: 'IT-компаний',
    statCandidates: 'Соискателей',
    statSuccess: 'Успешных трудоустройств',
    searchPlaceholder: 'Поиск по вакансиям, компаниям или навыкам...',
    filterAll: 'Все',
    filterVacancy: 'Вакансии',
    filterInternship: 'Стажировки',
    filterMentorship: 'Менторство',
    filterCareerEvent: 'Мероприятия',
    filterCandidate: 'Кандидаты',
    viewMap: 'Карта',
    viewList: 'Список',
    legendTitle: 'Легенда',
    legendAll: 'Все',
    legendVacancy: 'Вакансии',
    legendInternship: 'Стажировки',
    legendMentorship: 'Менторство',
    legendCareerEvent: 'Мероприятия',
    opportunitiesTitle: 'Возможности',
    filtersTitle: 'Фильтры',
    workType: 'Тип занятости',
    remoteLabel: 'Удалённая работа',
    officeLabel: 'В офисе',
    hybridLabel: 'Гибрид',
    salaryRange: 'Зарплата',
    programmingLanguages: 'Языки программирования',
    experienceLevel: 'Опыт работы',
    noExpLabel: 'Нет опыта',
    juniorLabel: 'Junior (до 1 года)',
    middleLabel: 'Middle (1-3 года)',
    seniorLabel: 'Senior (3+ лет)',
    clearFilters: 'Сбросить фильтры',
    results: (count) => `${count} ${getResultsWord(count, 'ru')}`,
    noResults: 'Ничего не найдено',
    footerLogo: 'Трамплин',
    footerDescription: 'Карьерная платформа для студентов и выпускников в сфере IT. Находите возможности, развивайтесь, достигайте целей.',
    footerCandidates: 'Соискателям',
    footerVacancies: 'Вакансии',
    footerInternships: 'Стажировки',
    footerMentorship: 'Менторство',
    footerEvents: 'Мероприятия',
    footerResume: 'Резюме',
    footerEmployers: 'Работодателям',
    footerPostJob: 'Разместить вакансию',
    footerSearch: 'Поиск кандидатов',
    footerPricing: 'Тарифы',
    footerUniversities: 'Вузам',
    footerPartnership: 'Партнёрство',
    footerCareerCenter: 'Карьерный центр',
    footerStatistics: 'Статистика',
    footerSupport: 'Поддержка',
    footerHelp: 'Справочный центр',
    footerContact: 'Связаться с нами',
    footerFAQ: 'FAQ',
    footerCopyright: '© 2026 Трамплин. Все права защищены.',
    loginTitle: 'Вход в аккаунт',
    loginSubtitle: 'Войдите, чтобы продолжить',
    registerTitle: 'Создать аккаунт',
    registerSubtitle: 'Присоединяйтесь к сообществу IT-специалистов',
    loginEmailLabel: 'Email',
    loginPhoneLabel: 'Номер телефона',
    loginPasswordLabel: 'Пароль',
    rememberText: 'Запомнить меня',
    forgotPassword: 'Забыли пароль?',
    orText: 'или',
    noAccountText: 'Нет аккаунта?',
    registerLink: 'Зарегистрироваться',
    curatorLoginLink: 'Войти как куратор',
    registerNameLabel: 'Имя',
    registerEmailLabel: 'Email',
    registerPhoneNameLabel: 'Имя',
    registerPhoneLabel: 'Номер телефона',
    registerPasswordLabel: 'Пароль',
    registerConfirmLabel: 'Подтвердите пароль',
    registerOrText: 'или',
    hasAccountText: 'Уже есть аккаунт?',
    loginLink: 'Войти',
    profile: 'Профиль',
    settings: 'Настройки',
    logout: 'Выйти'
  },
  en: {
    logo: 'Tramplin',
    navVacancies: 'Vacancies',
    navCandidates: 'Find candidates',
    navAbout: 'About',
    chatButton: 'Chat',
    login: 'Login',
    register: 'Sign up',
    heroBadge: 'New era of career opportunities',
    heroTitle1: 'Find',
    heroTitle2: 'IT career',
    heroTitle3: 'of your dreams',
    heroDescription: 'Jobs, internships, mentorship, and career events from leading IT companies in Russia on one platform',
    statVacancies: 'Active vacancies',
    statCompanies: 'IT companies',
    statCandidates: 'Candidates',
    statSuccess: 'Successful placements',
    searchPlaceholder: 'Search by vacancies, companies or skills...',
    filterAll: 'All',
    filterVacancy: 'Vacancies',
    filterInternship: 'Internships',
    filterMentorship: 'Mentorship',
    filterCareerEvent: 'Events',
    filterCandidate: 'Candidates',
    viewMap: 'Map',
    viewList: 'List',
    legendTitle: 'Legend',
    legendAll: 'All',
    legendVacancy: 'Vacancies',
    legendInternship: 'Internships',
    legendMentorship: 'Mentorship',
    legendCareerEvent: 'Events',
    opportunitiesTitle: 'Opportunities',
    filtersTitle: 'Filters',
    workType: 'Work Type',
    remoteLabel: 'Remote',
    officeLabel: 'Office',
    hybridLabel: 'Hybrid',
    salaryRange: 'Salary',
    programmingLanguages: 'Programming Languages',
    experienceLevel: 'Experience Level',
    noExpLabel: 'No experience',
    juniorLabel: 'Junior (up to 1 year)',
    middleLabel: 'Middle (1-3 years)',
    seniorLabel: 'Senior (3+ years)',
    clearFilters: 'Clear filters',
    results: (count) => `${count} ${count === 1 ? 'result' : 'results'}`,
    noResults: 'Nothing found',
    footerLogo: 'Tramplin',
    footerDescription: 'Career platform for students and graduates in IT. Find opportunities, develop, achieve goals.',
    footerCandidates: 'For candidates',
    footerVacancies: 'Vacancies',
    footerInternships: 'Internships',
    footerMentorship: 'Mentorship',
    footerEvents: 'Events',
    footerResume: 'Resume',
    footerEmployers: 'For employers',
    footerPostJob: 'Post a job',
    footerSearch: 'Search candidates',
    footerPricing: 'Pricing',
    footerUniversities: 'For universities',
    footerPartnership: 'Partnership',
    footerCareerCenter: 'Career center',
    footerStatistics: 'Statistics',
    footerSupport: 'Support',
    footerHelp: 'Help center',
    footerContact: 'Contact us',
    footerFAQ: 'FAQ',
    footerCopyright: '© 2026 Tramplin. All rights reserved.',
    loginTitle: 'Login',
    loginSubtitle: 'Sign in to continue',
    registerTitle: 'Create account',
    registerSubtitle: 'Join the IT community',
    loginEmailLabel: 'Email',
    loginPhoneLabel: 'Phone number',
    loginPasswordLabel: 'Password',
    rememberText: 'Remember me',
    forgotPassword: 'Forgot password?',
    orText: 'or',
    noAccountText: 'No account?',
    registerLink: 'Sign up',
    curatorLoginLink: 'Sign in as curator',
    registerNameLabel: 'Name',
    registerEmailLabel: 'Email',
    registerPhoneNameLabel: 'Name',
    registerPhoneLabel: 'Phone number',
    registerPasswordLabel: 'Password',
    registerConfirmLabel: 'Confirm password',
    registerOrText: 'or',
    hasAccountText: 'Already have an account?',
    loginLink: 'Login',
    profile: 'Profile',
    settings: 'Settings',
    logout: 'Logout'
  }
};

function getResultsWord(count, lang) {
  if (lang === 'ru') {
    if (count % 10 === 1 && count % 100 !== 11) return 'результат';
    if ([2, 3, 4].includes(count % 10) && ![12, 13, 14].includes(count % 100)) return 'результата';
    return 'результатов';
  } else {
    return count === 1 ? 'result' : 'results';
  }
}

function updateLanguage(lang) {
  currentLanguage = lang;
  const t = translations[lang];
  
  const logoText = document.getElementById('logoText');
  if (logoText) logoText.textContent = t.logo;
  
  const navVacancies = document.getElementById('navVacancies');
  if (navVacancies) navVacancies.textContent = t.navVacancies;

  const navCandidates = document.getElementById('navCandidates');
  if (navCandidates) navCandidates.textContent = t.navCandidates;
  
  const navAbout = document.getElementById('navAbout');
  if (navAbout) navAbout.textContent = t.navAbout;
  
  const chatText = document.getElementById('chatText');
  if (chatText) chatText.textContent = t.chatButton;
  
  const loginBtn = document.getElementById('loginBtn');
  if (loginBtn) loginBtn.textContent = t.login;
  
  const registerBtn = document.getElementById('registerBtn');
  if (registerBtn) registerBtn.textContent = t.register;
  
  const heroBadgeText = document.getElementById('heroBadgeText');
  if (heroBadgeText) heroBadgeText.textContent = t.heroBadge;
  
  const heroTitle1 = document.getElementById('heroTitle1');
  if (heroTitle1) heroTitle1.textContent = t.heroTitle1;
  
  const heroTitle2 = document.getElementById('heroTitle2');
  if (heroTitle2) heroTitle2.textContent = t.heroTitle2;
  
  const heroTitle3 = document.getElementById('heroTitle3');
  if (heroTitle3) heroTitle3.textContent = t.heroTitle3;
  
  const heroDescription = document.getElementById('heroDescription');
  if (heroDescription) heroDescription.textContent = t.heroDescription;
  
  const statVacancies = document.getElementById('statVacancies');
  if (statVacancies) statVacancies.textContent = t.statVacancies;
  
  const statCompanies = document.getElementById('statCompanies');
  if (statCompanies) statCompanies.textContent = t.statCompanies;
  
  const statCandidates = document.getElementById('statCandidates');
  if (statCandidates) statCandidates.textContent = t.statCandidates;
  
  const statSuccess = document.getElementById('statSuccess');
  if (statSuccess) statSuccess.textContent = t.statSuccess;
  
  const searchInput = document.getElementById('searchInput');
  if (searchInput) searchInput.placeholder = t.searchPlaceholder;
  
  const filterAllText = document.getElementById('filterAllText');
  if (filterAllText) filterAllText.textContent = t.filterAll;
  
  const filterVacancyText = document.getElementById('filterVacancyText');
  if (filterVacancyText) filterVacancyText.textContent = t.filterVacancy;
  
  const filterInternshipText = document.getElementById('filterInternshipText');
  if (filterInternshipText) filterInternshipText.textContent = t.filterInternship;
  
  const filterMentorshipText = document.getElementById('filterMentorshipText');
  if (filterMentorshipText) filterMentorshipText.textContent = t.filterMentorship;
  
  const filterCareerEventText = document.getElementById('filterCareerEventText');
  if (filterCareerEventText) filterCareerEventText.textContent = t.filterCareerEvent;

  const filterCandidateText = document.getElementById('filterCandidateText');
  if (filterCandidateText) filterCandidateText.textContent = t.filterCandidate;
  
  const viewMapText = document.getElementById('viewMapText');
  if (viewMapText) viewMapText.textContent = t.viewMap;
  
  const viewListText = document.getElementById('viewListText');
  if (viewListText) viewListText.textContent = t.viewList;
  
  const legendTitle = document.getElementById('legendTitle');
  if (legendTitle) legendTitle.textContent = t.legendTitle;
  
  const legendAll = document.getElementById('legendAll');
  if (legendAll) legendAll.textContent = t.legendAll;
  
  const legendVacancy = document.getElementById('legendVacancy');
  if (legendVacancy) legendVacancy.textContent = t.legendVacancy;
  
  const legendInternship = document.getElementById('legendInternship');
  if (legendInternship) legendInternship.textContent = t.legendInternship;
  
  const legendMentorship = document.getElementById('legendMentorship');
  if (legendMentorship) legendMentorship.textContent = t.legendMentorship;
  
  const legendCareerEvent = document.getElementById('legendCareerEvent');
  if (legendCareerEvent) legendCareerEvent.textContent = t.legendCareerEvent;
  
  const opportunitiesTitle = document.getElementById('opportunitiesTitle');
  if (opportunitiesTitle) opportunitiesTitle.textContent = getRoleAwarePanelTitle();
  
  const filtersTitle = document.getElementById('filtersTitle');
  if (filtersTitle) filtersTitle.textContent = t.filtersTitle;
  
  const workType = document.getElementById('workType');
  if (workType) workType.textContent = t.workType;
  
  const remoteLabel = document.getElementById('remoteLabel');
  if (remoteLabel) remoteLabel.textContent = t.remoteLabel;
  
  const officeLabel = document.getElementById('officeLabel');
  if (officeLabel) officeLabel.textContent = t.officeLabel;
  
  const hybridLabel = document.getElementById('hybridLabel');
  if (hybridLabel) hybridLabel.textContent = t.hybridLabel;
  
  const salaryRange = document.getElementById('salaryRange');
  if (salaryRange) salaryRange.textContent = t.salaryRange;
  
  const programmingLanguages = document.getElementById('programmingLanguages');
  if (programmingLanguages) programmingLanguages.textContent = t.programmingLanguages;
  
  const experienceLevel = document.getElementById('experienceLevel');
  if (experienceLevel) experienceLevel.textContent = t.experienceLevel;
  
  const noExpLabel = document.getElementById('noExpLabel');
  if (noExpLabel) noExpLabel.textContent = t.noExpLabel;
  
  const juniorLabel = document.getElementById('juniorLabel');
  if (juniorLabel) juniorLabel.textContent = t.juniorLabel;
  
  const middleLabel = document.getElementById('middleLabel');
  if (middleLabel) middleLabel.textContent = t.middleLabel;
  
  const seniorLabel = document.getElementById('seniorLabel');
  if (seniorLabel) seniorLabel.textContent = t.seniorLabel;
  
  const clearFilters = document.getElementById('clearFilters');
  if (clearFilters) clearFilters.textContent = t.clearFilters;
  
  const footerLogo = document.getElementById('footerLogo');
  if (footerLogo) footerLogo.textContent = t.footerLogo;
  
  const footerDescription = document.getElementById('footerDescription');
  if (footerDescription) footerDescription.textContent = t.footerDescription;
  
  const footerCandidates = document.getElementById('footerCandidates');
  if (footerCandidates) footerCandidates.textContent = t.footerCandidates;
  
  const footerVacancies = document.getElementById('footerVacancies');
  if (footerVacancies) footerVacancies.textContent = t.footerVacancies;
  
  const footerInternships = document.getElementById('footerInternships');
  if (footerInternships) footerInternships.textContent = t.footerInternships;
  
  const footerMentorship = document.getElementById('footerMentorship');
  if (footerMentorship) footerMentorship.textContent = t.footerMentorship;
  
  const footerEvents = document.getElementById('footerEvents');
  if (footerEvents) footerEvents.textContent = t.footerEvents;
  
  const footerResume = document.getElementById('footerResume');
  if (footerResume) footerResume.textContent = t.footerResume;
  
  const footerEmployers = document.getElementById('footerEmployers');
  if (footerEmployers) footerEmployers.textContent = t.footerEmployers;
  
  const footerPostJob = document.getElementById('footerPostJob');
  if (footerPostJob) footerPostJob.textContent = t.footerPostJob;
  
  const footerSearch = document.getElementById('footerSearch');
  if (footerSearch) footerSearch.textContent = t.footerSearch;
  
  const footerPricing = document.getElementById('footerPricing');
  if (footerPricing) footerPricing.textContent = t.footerPricing;
  
  const footerUniversities = document.getElementById('footerUniversities');
  if (footerUniversities) footerUniversities.textContent = t.footerUniversities;
  
  const footerPartnership = document.getElementById('footerPartnership');
  if (footerPartnership) footerPartnership.textContent = t.footerPartnership;
  
  const footerCareerCenter = document.getElementById('footerCareerCenter');
  if (footerCareerCenter) footerCareerCenter.textContent = t.footerCareerCenter;
  
  const footerStatistics = document.getElementById('footerStatistics');
  if (footerStatistics) footerStatistics.textContent = t.footerStatistics;
  
  const footerSupport = document.getElementById('footerSupport');
  if (footerSupport) footerSupport.textContent = t.footerSupport;
  
  const footerHelp = document.getElementById('footerHelp');
  if (footerHelp) footerHelp.textContent = t.footerHelp;
  
  const footerContact = document.getElementById('footerContact');
  if (footerContact) footerContact.textContent = t.footerContact;
  
  const footerFAQ = document.getElementById('footerFAQ');
  if (footerFAQ) footerFAQ.textContent = t.footerFAQ;
  
  const footerCopyright = document.getElementById('footerCopyright');
  if (footerCopyright) footerCopyright.textContent = t.footerCopyright;
  
  const loginTitle = document.getElementById('loginTitle');
  if (loginTitle) loginTitle.textContent = t.loginTitle;
  
  const loginSubtitle = document.getElementById('loginSubtitle');
  if (loginSubtitle) loginSubtitle.textContent = t.loginSubtitle;
  
  const loginEmailLabel = document.getElementById('loginEmailLabel');
  if (loginEmailLabel) loginEmailLabel.textContent = t.loginEmailLabel;
  
  const loginPhoneLabel = document.getElementById('loginPhoneLabel');
  if (loginPhoneLabel) loginPhoneLabel.textContent = t.loginPhoneLabel;
  
  const loginPasswordLabel = document.getElementById('loginPasswordLabel');
  if (loginPasswordLabel) loginPasswordLabel.textContent = t.loginPasswordLabel;
  
  const rememberText = document.getElementById('rememberText');
  if (rememberText) rememberText.textContent = t.rememberText;
  
  const forgotPassword = document.getElementById('forgotPassword');
  if (forgotPassword) forgotPassword.textContent = t.forgotPassword;
  
  const orText = document.getElementById('orText');
  if (orText) orText.textContent = t.orText;
  
  const noAccountText = document.getElementById('noAccountText');
  if (noAccountText) noAccountText.textContent = t.noAccountText;
  
  const registerLink = document.getElementById('registerLink');
  if (registerLink) registerLink.textContent = t.registerLink;

  const curatorLoginLink = document.getElementById('curatorLoginLink');
  if (curatorLoginLink) curatorLoginLink.textContent = t.curatorLoginLink;
  
  const profileMenuItem = document.getElementById('profileMenuItem');
  if (profileMenuItem) profileMenuItem.textContent = t.profile;
  
  const settingsMenuItem = document.getElementById('settingsMenuItem');
  if (settingsMenuItem) settingsMenuItem.textContent = t.settings;
  
  const logoutMenuItem = document.getElementById('logoutMenuItem');
  if (logoutMenuItem) logoutMenuItem.textContent = t.logout;
  
  renderCards(currentFilter);
  
  if (map) {
    updateMapMarkers(currentFilter);
  }
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.classList.add('modal-open');
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    document.body.classList.remove('modal-open');
  }
}

function switchLoginTab(tab) {
  const emailTab = document.getElementById('loginEmailTab');
  const phoneTab = document.getElementById('loginPhoneTab');
  const emailContent = document.getElementById('loginEmailContent');
  const phoneContent = document.getElementById('loginPhoneContent');
  if (tab === 'email') {
    if (emailTab) emailTab.classList.add('active');
    if (phoneTab) phoneTab.classList.remove('active');
    if (emailContent) emailContent.classList.add('active');
    if (phoneContent) phoneContent.classList.remove('active');
  } else {
    if (phoneTab) phoneTab.classList.add('active');
    if (emailTab) emailTab.classList.remove('active');
    if (phoneContent) phoneContent.classList.add('active');
    if (emailContent) emailContent.classList.remove('active');
  }
}

function switchToRegister() {
  closeModal('loginModal');
  openModal('registerModal');
}

function switchToLogin() {
  closeModal('registerModal');
  openModal('loginModal');
}

function handleLogin() {
  const email = document.getElementById('loginEmail')?.value;
  const phone = document.getElementById('loginPhone')?.value;
  const password = document.getElementById('loginPassword')?.value;
  if ((!email && !phone) || !password) {
    alert(currentLanguage === 'ru' ? 'Пожалуйста, заполните все поля' : 'Please fill in all fields');
    return;
  }
  isLoggedIn = true;
  updateAvatarForLoggedIn();
  alert(currentLanguage === 'ru' ? 'Вход выполнен успешно!' : 'Login successful!');
  closeModal('loginModal');
}

function handleCuratorLogin() {
  handleLogin();
}

function handleGoogleLogin() {
  alert(currentLanguage === 'ru' ? 'Вход через Google' : 'Google login');
}

function handleGithubLogin() {
  alert(currentLanguage === 'ru' ? 'Вход через GitHub' : 'GitHub login');
}

function updateAvatarForLoggedIn() {
  const avatar = document.getElementById('userAvatar');
  if (!avatar) return;
  avatar.classList.remove('guest');
  avatar.innerHTML = '';
  const name = document.getElementById('registerName')?.value || document.getElementById('registerPhoneName')?.value || 'User';
  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  avatar.style.background = 'var(--accent-gradient)';
  avatar.style.fontSize = '18px';
  avatar.style.fontWeight = '600';
  avatar.style.color = 'white';
  avatar.textContent = initials;
}

function updateAvatarForGuest() {
  const avatar = document.getElementById('userAvatar');
  if (!avatar) return;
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

function isSessionAuthenticated() {
  return Boolean(localStorage.getItem('tramplin_token') || sessionStorage.getItem('tramplin_token'));
}

function getSessionUser() {
  const raw = localStorage.getItem('tramplin_user') || sessionStorage.getItem('tramplin_user');
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function getSessionToken() {
  return localStorage.getItem('tramplin_token') || sessionStorage.getItem('tramplin_token');
}

function getActiveUserRole() {
  const user = getSessionUser();
  return user?.role || null;
}

function isEmployerUser() {
  return Boolean(getSessionToken()) && getActiveUserRole() === 'employer';
}

function ensureEmployerNavLink() {
  const navLinks = document.querySelector('.nav-links');
  if (!navLinks) return;

  let navItem = document.getElementById('navCandidatesItem');
  if (!navItem) {
    navItem = document.createElement('li');
    navItem.id = 'navCandidatesItem';
    navItem.innerHTML = '<a href="kandidat.html" id="navCandidates">Найти кандидата</a>';
    const navAboutItem = document.getElementById('navAbout')?.closest('li');
    if (navAboutItem) {
      navLinks.insertBefore(navItem, navAboutItem);
    } else {
      navLinks.appendChild(navItem);
    }
  }

  navItem.style.display = isEmployerUser() ? '' : 'none';
}

function getRoleAwareSearchPlaceholder() {
  if (isEmployerUser()) {
    return currentLanguage === 'ru'
      ? 'Поиск кандидатов по навыкам, вузу или имени...'
      : 'Search candidates by skills, university, or name...';
  }
  return translations[currentLanguage].searchPlaceholder;
}

function getRoleAwarePanelTitle() {
  if (isEmployerUser() && currentFilter === 'candidate') {
    return currentLanguage === 'ru' ? 'Подборка кандидатов' : 'Candidate shortlist';
  }
  return translations[currentLanguage].opportunitiesTitle;
}

function applyRoleAwareSearchUi() {
  const searchInput = document.getElementById('searchInput');
  if (!searchInput) return;
  searchInput.placeholder = getRoleAwareSearchPlaceholder();
  const title = document.getElementById('opportunitiesTitle');
  if (title) title.textContent = getRoleAwarePanelTitle();
  const candidateFilter = document.getElementById('filterCandidate');
  if (candidateFilter) {
    candidateFilter.style.display = isEmployerUser() ? 'inline-flex' : 'none';
  }
  ensureEmployerNavLink();
}

function getSearchTerm() {
  return document.getElementById('searchInput')?.value?.trim().toLowerCase() || '';
}

function normalizeCandidateFromApi(item) {
  const skills = Array.isArray(item.skills) ? item.skills : [];
  const projects = Array.isArray(item.projects) ? item.projects : [];
  const repos = Array.isArray(item.repos) ? item.repos : [];
  const education = [item.university, item.faculty, item.course].filter(Boolean).join(', ');
  return {
    id: item.user_id,
    name: item.display_name || item.email || `Candidate ${item.user_id}`,
    email: item.email || '',
    role: item.headline || (currentLanguage === 'ru' ? 'Кандидат' : 'Candidate'),
    education: education || (currentLanguage === 'ru' ? 'Образование не указано' : 'Education is not specified'),
    skills,
    experience: item.experience || 'junior',
    location: item.location || (currentLanguage === 'ru' ? 'Не указано' : 'Unknown'),
    locationType: item.location_type || 'remote',
    about: item.about || '',
    projects,
    repos,
    contacts: {
      email: item.email || '',
      phone: item.phone || '',
      telegram: item.telegram || '',
      github: item.github || '',
    },
    applicationsCount: Number(item.applications_count || 0),
    lastAppliedAt: item.last_applied_at || '',
    avatar: (item.display_name || item.email || 'U')[0].toUpperCase(),
  };
}

async function loadLiveCandidates() {
  if (!isEmployerUser()) {
    candidatePreview = [];
    return false;
  }

  try {
    const response = await fetch('/applications/employer/candidates', {
      headers: {
        Authorization: `Bearer ${getSessionToken()}`,
      },
    });
    if (!response.ok) return false;
    const data = await response.json().catch(() => ({}));
    const items = Array.isArray(data.items) ? data.items : [];
    candidatePreview = items.map(normalizeCandidateFromApi);
    return candidatePreview.length > 0;
  } catch {
    return false;
  }
}

function getFavoritesStorageKey() {
  return 'tramplin_opportunity_favorites';
}

function getFavoriteIds() {
  try {
    const raw = localStorage.getItem(getFavoritesStorageKey()) || '[]';
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function isFavoriteOpportunity(id) {
  return getFavoriteIds().includes(id);
}

function toggleFavoriteOpportunity(id) {
  const items = getFavoriteIds();
  const next = items.includes(id) ? items.filter((item) => item !== id) : [id, ...items];
  localStorage.setItem(getFavoritesStorageKey(), JSON.stringify(next));
  return next.includes(id);
}

function renderCardActions(opp) {
  if (isEmployerUser()) {
    return `
      <button class="card-action contact-action icon-action" title="${currentLanguage === 'ru' ? 'Связаться' : 'Contact'}">
        <i data-lucide="messages-square"></i>
      </button>
      <button class="card-action share-action icon-action" title="${currentLanguage === 'ru' ? '\u041f\u043e\u0434\u0435\u043b\u0438\u0442\u044c\u0441\u044f \u0432 \u0447\u0430\u0442\u0435' : 'Share via chat'}">
        <i data-lucide="share-2"></i>
      </button>
    `;
  }

  return `
    <button class="card-action apply-action icon-action" title="${currentLanguage === 'ru' ? (isSignupOpportunity(opp.type) ? 'Записаться' : 'Откликнуться') : (isSignupOpportunity(opp.type) ? 'Sign up' : 'Apply')}">
      <i data-lucide="send"></i>
    </button>
    <button class="card-action contact-action icon-action" title="${currentLanguage === 'ru' ? 'Связаться' : 'Contact'}">
      <i data-lucide="messages-square"></i>
    </button>
    <button class="card-action favorite-action icon-action ${isFavoriteOpportunity(opp.id) ? 'active' : ''}" title="${currentLanguage === 'ru' ? 'В избранное' : 'Favorite'}">
      <i data-lucide="heart"></i>
    </button>
    <button class="card-action share-action icon-action" title="${currentLanguage === 'ru' ? 'Поделиться в чате' : 'Share via chat'}">
      <i data-lucide="share-2"></i>
    </button>
  `;
}

function applyCandidateFiltersToData(data) {
  const term = getSearchTerm();
  return data.filter((candidate) => {
    if (filters.remote && candidate.locationType !== 'remote') return false;
    if (filters.office && candidate.locationType !== 'office') return false;
    if (filters.hybrid && candidate.locationType !== 'hybrid') return false;
    if (filters.languages.length > 0) {
      const hasSkill = candidate.skills.some((skill) =>
        filters.languages.some((lang) => skill.toLowerCase().includes(lang.toLowerCase()))
      );
      if (!hasSkill) return false;
    }
    if (filters.experience.length > 0 && !filters.experience.includes(candidate.experience)) return false;
    if (!term) return true;

    return [
      candidate.name,
      candidate.role,
      candidate.education,
      candidate.location,
      candidate.about,
      candidate.email,
      ...candidate.skills,
    ]
      .filter(Boolean)
      .some((value) => value.toLowerCase().includes(term));
  });
}

function renderCandidatePreviewCards() {
  const container = document.getElementById('cardsContainer');
  if (!container) return;

  const filtered = applyCandidateFiltersToData(candidatePreview);
  updateResultsCount(filtered.length);

  if (!filtered.length) {
    container.innerHTML = `<div class="no-results">${currentLanguage === 'ru' ? 'Кандидаты не найдены' : 'No candidates found'}</div>`;
    return;
  }

  container.innerHTML = filtered.map((candidate) => `
    <div class="opportunity-card type-candidate" data-id="${candidate.id}">
      <div class="card-header">
        <div class="card-company">
          <div class="company-logo candidate-logo">${candidate.avatar}</div>
          <div class="company-info">
            <h4>${candidate.name}</h4>
            <span>${candidate.location}</span>
          </div>
        </div>
        <span class="card-type type-candidate">${currentLanguage === 'ru' ? 'Кандидат' : 'Candidate'}</span>
      </div>
      <h3 class="card-title">${candidate.role}</h3>
      <p class="card-description">${candidate.about || candidate.education}</p>
      <div class="card-meta">
        <div class="meta-item"><i data-lucide="graduation-cap"></i>${candidate.education}</div>
        <div class="meta-item"><i data-lucide="briefcase"></i>${candidate.experience}</div>
      </div>
      <div class="card-tags">${candidate.skills.slice(0, 5).map((skill) => `<span class="tag">${skill}</span>`).join('')}</div>
      <div class="card-footer">
        <span class="card-date">${currentLanguage === 'ru' ? `Откликов: ${candidate.applicationsCount}` : `Applications: ${candidate.applicationsCount}`}</span>
        <div class="card-actions candidate-card-actions">
          <button class="card-action candidate-message-action" type="button">${currentLanguage === 'ru' ? 'Написать' : 'Message'}</button>
        </div>
      </div>
    </div>
  `).join('');

  if (window.lucide) lucide.createIcons();
  window.dispatchEvent(new CustomEvent('tramplin:cards-rendered'));
}

function openCandidateDetailModal(candidateId) {
  const candidate = candidatePreview.find((item) => item.id === candidateId);
  if (!candidate) return;

  const title = document.getElementById('detailTitle');
  const company = document.getElementById('detailCompany');
  const body = document.getElementById('detailBody');
  if (!title || !company || !body) return;

  title.textContent = candidate.name;
  company.textContent = candidate.role || (currentLanguage === 'ru' ? 'Кандидат' : 'Candidate');
  body.innerHTML = `
    <div class="detail-section">
      <h3>${currentLanguage === 'ru' ? 'О себе' : 'About'}</h3>
      <p>${candidate.about || (currentLanguage === 'ru' ? 'Описание не указано.' : 'No description provided.')}</p>
    </div>
    <div class="detail-section">
      <h3>${currentLanguage === 'ru' ? 'Образование' : 'Education'}</h3>
      <p>${candidate.education || '-'}</p>
    </div>
    <div class="detail-section">
      <h3>${currentLanguage === 'ru' ? 'Навыки' : 'Skills'}</h3>
      <div class="detail-tags">
        ${(candidate.skills || []).map((skill) => `<span class="tag">${skill}</span>`).join('')}
      </div>
    </div>
    <div class="detail-section">
      <h3>${currentLanguage === 'ru' ? 'Проекты' : 'Projects'}</h3>
      <ul>${(candidate.projects || []).map((project) => `<li>${project}</li>`).join('') || `<li>${currentLanguage === 'ru' ? 'Не указано' : 'Not specified'}</li>`}</ul>
    </div>
    <div style="display:flex; gap:12px; margin-top:20px;">
      <button class="btn-apply" id="candidateMessageBtn">${currentLanguage === 'ru' ? 'Написать кандидату' : 'Message candidate'}</button>
    </div>
  `;

  document.getElementById('candidateMessageBtn')?.addEventListener('click', () => {
    startCandidateChat(candidate.id).catch(() => {});
  });
  if (window.lucide) lucide.createIcons();
  openModal('detailModal');
}

async function startCandidateChat(candidateId) {
  const candidate = candidatePreview.find((item) => item.id === candidateId);
  if (!candidate) return;

  if (!isSessionAuthenticated()) {
    openModal('loginModal');
    return;
  }

  if (typeof window.startHireChatWithIdentity !== 'function') {
    alert(currentLanguage === 'ru' ? 'Чат пока недоступен.' : 'Chat is unavailable.');
    return;
  }

  await window.startHireChatWithIdentity(
    candidate.email,
    currentLanguage === 'ru'
      ? `Здравствуйте! Хочу обсудить кандидатуру ${candidate.name}.`
      : `Hello! I would like to discuss ${candidate.name}.`
  );
}

function getOpportunityChatIdentity(id) {
  const map = {
    1: 'team@codeforge.local',
    2: 'jobs@nebulasoft.local',
    3: 'career@bytebridge.local',
    4: 'team@codeforge.local',
    5: 'jobs@nebulasoft.local',
    6: 'career@bytebridge.local',
  };
  return map[id] || 'team@codeforge.local';
}

async function contactOpportunityById(id) {
  const opp = opportunities.find((item) => item.id === id);
  if (!opp) return;

  const token = getSessionToken();
  if (!token) {
    openModal('loginModal');
    return;
  }

  try {
    const participantId = opp.ownerId || null;
    if (participantId) {
      const response = await fetch('/chat/threads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          participant_user_id: participantId,
          opening_message: currentLanguage === 'ru'
            ? `Здравствуйте! Хочу обсудить ${isSignupOpportunity(opp.type) ? 'мероприятие' : 'возможность'} "${opp.title?.ru || opp.title?.en || ''}".`
            : `Hello! I would like to discuss the ${opp.type === 'career_event' ? 'event' : 'opportunity'} "${opp.title?.en || opp.title?.ru || ''}".`,
        }),
      });
      if (!response.ok) {
        throw new Error(currentLanguage === 'ru' ? 'Не удалось открыть чат.' : 'Could not open chat.');
      }
      window.dispatchEvent(new CustomEvent('tramplin:open-chat-widget'));
      return;
    }

    if (typeof window.startHireChatWithIdentity !== 'function') {
      alert(currentLanguage === 'ru' ? 'Чат пока недоступен.' : 'Chat is unavailable.');
      return;
    }

    await window.startHireChatWithIdentity(
      getOpportunityChatIdentity(id),
      currentLanguage === 'ru'
        ? `Здравствуйте! Хочу обсудить ${isSignupOpportunity(opp.type) ? 'мероприятие' : 'возможность'} "${opp.title?.ru || opp.title?.en || ''}".`
        : `Hello! I would like to discuss the ${opp.type === 'career_event' ? 'event' : 'opportunity'} "${opp.title?.en || opp.title?.ru || ''}".`
    );
  } catch (error) {
    alert(error instanceof Error ? error.message : (currentLanguage === 'ru' ? 'Не удалось открыть чат.' : 'Could not open chat.'));
  }
}

function getOpportunityShareUrl(opp) {
  const target = new URL('job.html', window.location.href);
  target.searchParams.set('type', opp.type || 'vacancy');
  target.searchParams.set('open', String(opp.id));
  return target.toString();
}

async function shareOpportunityById(id) {
  const opp = opportunities.find((item) => item.id === id);
  if (!opp) return;

  if (!isSessionAuthenticated()) {
    openModal('loginModal');
    return;
  }

  if (typeof window.shareOpportunityViaChat !== 'function') {
    alert(currentLanguage === 'ru' ? 'Чат пока недоступен.' : 'Chat is unavailable.');
    return;
  }

  await window.shareOpportunityViaChat({
    id: opp.id,
    type: opp.type,
    title: opp.title?.ru || opp.title?.en || 'Возможность',
    company: opp.company || '',
    location: opp.location || '',
    url: getOpportunityShareUrl(opp),
  });
}

function saveApplication(opp) {
  const key = 'tramplin_applications';
  const raw = localStorage.getItem(key) || '[]';
  let items = [];
  try {
    items = JSON.parse(raw);
  } catch {
    items = [];
  }

  if (items.some((item) => item.opportunity_id === opp.id)) {
    return false;
  }

  items.unshift({
    opportunity_id: opp.id,
    company_name: opp.company,
    title: opp.title?.ru || opp.title?.en || 'Возможность',
    applied_at: new Date().toISOString(),
    status: 'pending',
  });
  localStorage.setItem(key, JSON.stringify(items));
  return true;
}

function applyToOpportunityById(id) {
  const opp = opportunities.find((item) => item.id === id);
  if (!opp) return;

  if (!isSessionAuthenticated()) {
    openModal('loginModal');
    return;
  }

  const created = saveApplication(opp);
  if (!created) {
    alert(currentLanguage === 'ru' ? 'Вы уже откликались на эту возможность.' : 'You already applied to this opportunity.');
    return;
  }

  alert(currentLanguage === 'ru' ? 'Отклик отправлен.' : 'Application sent.');
}

ymaps.ready(initMap);

async function applyToOpportunityById(id) {
  const opp = opportunities.find((item) => item.id === id);
  if (!opp) return;

  if (!isSessionAuthenticated()) {
    openModal('loginModal');
    return;
  }

  if (getActiveUserRole() !== 'seeker') {
    alert(currentLanguage === 'ru' ? 'Отклики доступны только соискателям.' : 'Only seekers can apply.');
    return;
  }

  try {
    const response = await fetch('/applications', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${getSessionToken()}`,
      },
      body: JSON.stringify({ opportunity_id: opp.id }),
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(typeof payload.detail === 'string'
        ? payload.detail
        : (currentLanguage === 'ru' ? 'Не удалось отправить отклик.' : 'Could not send application.'));
    }

    saveApplication(opp);
    alert(currentLanguage === 'ru' ? 'Отклик отправлен.' : 'Application sent.');
  } catch (error) {
    alert(error instanceof Error
      ? error.message
      : (currentLanguage === 'ru' ? 'Не удалось отправить отклик.' : 'Could not send application.'));
  }
}

function initMap() {
  map = new ymaps.Map('map', {
    center: [55.76, 37.64],
    zoom: 10,
    controls: ['zoomControl', 'fullscreenControl']
  });
  map.options.set('preset', 'islands#darkIcon');
  updateMapMarkers(currentFilter);

  map.geoObjects.events.add('click', function(e) {
    const placemark = e.get('target');
    const cardId = placemark.properties.get('cardId');
    if (cardId) {
      document.querySelectorAll('.opportunity-card').forEach(c => c.classList.remove('highlight'));
      const card = document.querySelector(`.opportunity-card[data-id="${cardId}"]`);
      if (card) {
        card.classList.add('highlight');
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  });
}

function updateMapMarkers(filter) {
  if (!map) return;
  if (placemarks.length) {
    placemarks.forEach(p => map.geoObjects.remove(p));
    placemarks = [];
    placemarksById = {};
  }
  if (filter === 'candidate') {
    return;
  }
  let filtered = filter === 'all' ? opportunities : opportunities.filter(opp => opp.type === filter);
  const term = getSearchTerm();
  if (term) {
    filtered = filtered.filter((opp) =>
      opp.company.toLowerCase().includes(term) ||
      opp.title[currentLanguage].toLowerCase().includes(term) ||
      opp.tags.some((tag) => tag.toLowerCase().includes(term))
    );
  }
  filtered = applyFiltersToData(filtered);
  filtered.forEach(opp => {
    const typeMeta = getOpportunityTypeMeta(opp.type, currentLanguage);
    const placemark = new ymaps.Placemark(opp.coords, {
      hintContent: opp.company,
      balloonContent: `<div style="color: #000; padding: 8px;"><b>${opp.company}</b><br>${opp.title[currentLanguage]}<br><span style="color: ${typeMeta.color}">${typeMeta.label}</span></div>`
    }, {
      iconLayout: 'default#imageWithContent',
      iconImageHref: '',
      iconContent: typeMeta.icon,
      iconColor: typeMeta.color,
      iconImageSize: [36, 36],
      iconContentOffset: [0, 0],
      iconContentLayout: ymaps.templateLayoutFactory.createClass(
        '<div style="width: 36px; height: 36px; border-radius: 50%; background: {{ properties.iconColor }}; display: flex; align-items: center; justify-content: center; color: white; font-size: 16px;">{{ properties.iconContent }}</div>'
      )
    });
    placemark.properties.set('iconColor', typeMeta.color);
    placemark.properties.set('iconContent', typeMeta.icon);
    placemark.properties.set('cardId', opp.id);
    map.geoObjects.add(placemark);
    placemarks.push(placemark);
    placemarksById[opp.id] = placemark;
  });
}

function applyFiltersToData(data) {
  return data.filter(opp => {
    if (filters.remote && !opp.remote) return false;
    if (filters.office && opp.locationType === 'remote') return false;
    if (filters.hybrid && opp.locationType !== 'hybrid') return false;
    if (filters.salaryMin && opp.salaryNum && opp.salaryNum[0] < filters.salaryMin) return false;
    if (filters.salaryMax && opp.salaryNum && opp.salaryNum[1] > filters.salaryMax) return false;
    if (filters.languages.length > 0) {
      const hasLanguage = opp.tags.some(tag => filters.languages.some(lang => tag.toLowerCase().includes(lang.toLowerCase())));
      if (!hasLanguage) return false;
    }
    if (filters.experience.length > 0 && !filters.experience.includes(opp.experience)) return false;
    return true;
  });
}

function renderCards(filter) {
  const container = document.getElementById('cardsContainer');
  if (!container) return;
  if (filter === 'candidate') {
    renderCandidatePreviewCards();
    return;
  }
  
  let filtered = filter === 'all' ? opportunities : opportunities.filter(opp => opp.type === filter);
  const term = getSearchTerm();
  if (term) {
    filtered = filtered.filter((opp) =>
      opp.company.toLowerCase().includes(term) ||
      opp.title[currentLanguage].toLowerCase().includes(term) ||
      opp.tags.some((tag) => tag.toLowerCase().includes(term))
    );
  }
  filtered = applyFiltersToData(filtered);
  updateResultsCount(filtered.length);
  if (filtered.length === 0) {
    container.innerHTML = `<div class="no-results">${translations[currentLanguage].noResults}</div>`;
    return;
  }
  container.innerHTML = filtered.map(opp => `
    <div class="opportunity-card type-${opp.type}" data-id="${opp.id}">
      <div class="card-header">
        <div class="card-company">
          <div class="company-logo" style="background: ${getOpportunityTypeMeta(opp.type).softColor}; color: ${getOpportunityTypeMeta(opp.type).color}">${opp.logo}</div>
          <div class="company-info"><h4>${opp.company}</h4><span>${opp.location}</span></div>
        </div>
        <span class="card-type type-${opp.type}">${getOpportunityTypeMeta(opp.type, currentLanguage).label}</span>
      </div>
      <h3 class="card-title">${opp.title[currentLanguage]}</h3>
      <p class="card-description">${opp.description[currentLanguage]}</p>
      <div class="card-meta">
        ${opp.salary ? `<div class="meta-item salary"><i data-lucide="banknote"></i>${formatSalaryDisplay(opp.salary, currentLanguage)}</div>` : ''}
        <div class="meta-item"><i data-lucide="map-pin"></i>${opp.location}</div>
      </div>
      <div class="card-tags">${opp.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}</div>
      <div class="card-footer">
        <span class="card-date">${opp.date[currentLanguage]}</span>
        <div class="card-actions">
          ${renderCardActions(opp)}
        </div>
      </div>
    </div>
  `).join('');
  if (window.lucide) lucide.createIcons();
  window.dispatchEvent(new CustomEvent('tramplin:cards-rendered'));
}

function updateResultsCount(count) {
  const resultsCount = document.getElementById('resultsCount');
  if (resultsCount) {
    resultsCount.textContent = translations[currentLanguage].results(count);
  }
}

function applyFilters() {
  applyRoleAwareSearchUi();
  renderCards(currentFilter);
  updateMapMarkers(currentFilter);
}

function navigateToJobWithFilter(filterType) {
  window.location.href = `job.html?type=${filterType}`;
}

const filterAll = document.getElementById('filterAll');
if (filterAll) {
  filterAll.addEventListener('click', function() {
    setActiveFilter('all');
    currentFilter = 'all';
    applyFilters();
    updateLegendActive('all');
  });
}

const filterVacancy = document.getElementById('filterVacancy');
if (filterVacancy) {
  filterVacancy.addEventListener('click', function() {
    setActiveFilter('vacancy');
    currentFilter = 'vacancy';
    applyFilters();
    updateLegendActive('vacancy');
  });
}

const filterInternship = document.getElementById('filterInternship');
if (filterInternship) {
  filterInternship.addEventListener('click', function() {
    setActiveFilter('internship');
    currentFilter = 'internship';
    applyFilters();
    updateLegendActive('internship');
  });
}

const filterMentorship = document.getElementById('filterMentorship');
if (filterMentorship) {
  filterMentorship.addEventListener('click', function() {
    setActiveFilter('mentorship');
    currentFilter = 'mentorship';
    applyFilters();
    updateLegendActive('mentorship');
  });
}

const filterCareerEvent = document.getElementById('filterCareerEvent');
if (filterCareerEvent) {
  filterCareerEvent.addEventListener('click', function() {
    setActiveFilter('career_event');
    currentFilter = 'career_event';
    applyFilters();
    updateLegendActive('career_event');
  });
}

const filterCandidate = document.getElementById('filterCandidate');
if (filterCandidate) {
  filterCandidate.addEventListener('click', function() {
    setActiveFilter('candidate');
    currentFilter = 'candidate';
    applyFilters();
    updateLegendActive('candidate');
  });
}

function setActiveFilter(filter) {
  document.querySelectorAll('.filter-pill').forEach(pill => pill.classList.remove('active'));
  const suffixMap = {
    all: 'All',
    vacancy: 'Vacancy',
    internship: 'Internship',
    mentorship: 'Mentorship',
    career_event: 'CareerEvent',
    candidate: 'Candidate',
  };
  const suffix = suffixMap[filter] || `${filter.charAt(0).toUpperCase() + filter.slice(1)}`;
  const activePill = document.getElementById(`filter${suffix}`);
  if (activePill) activePill.classList.add('active');
}

document.querySelectorAll('.legend-item').forEach(item => {
  item.addEventListener('click', function() {
    const filter = this.dataset.filter;
    setActiveFilter(filter);
    currentFilter = filter;
    applyFilters();
    updateLegendActive(filter);
  });
});

function updateLegendActive(filter) {
  document.querySelectorAll('.legend-item').forEach(item => {
    item.classList.remove('active');
    if (item.dataset.filter === filter) item.classList.add('active');
  });
}

const viewMap = document.getElementById('viewMap');
if (viewMap) {
  viewMap.addEventListener('click', function() {
    const viewMapBtn = document.getElementById('viewMap');
    const viewListBtn = document.getElementById('viewList');
    const mainContent = document.getElementById('mainContent');
    if (viewMapBtn) viewMapBtn.classList.add('active');
    if (viewListBtn) viewListBtn.classList.remove('active');
    if (mainContent) mainContent.classList.remove('list-view');
    setTimeout(() => { if (map) map.container.fitToViewport(); }, 100);
  });
}

const viewList = document.getElementById('viewList');
if (viewList) {
  viewList.addEventListener('click', function() {
    if (currentFilter === 'candidate') {
      window.location.href = 'kandidat.html';
      return;
    }
    let filterType = 'all';
    if (currentFilter === 'vacancy') filterType = 'vacancy';
    else if (currentFilter === 'internship') filterType = 'internship';
    else if (currentFilter === 'mentorship') filterType = 'mentorship';
    else if (currentFilter === 'career_event') filterType = 'career_event';
    else filterType = 'all';
    
    navigateToJobWithFilter(filterType);
  });
}

const remoteWork = document.getElementById('remoteWork');
if (remoteWork) remoteWork.addEventListener('change', e => { filters.remote = e.target.checked; applyFilters(); });

const officeWork = document.getElementById('officeWork');
if (officeWork) officeWork.addEventListener('change', e => { filters.office = e.target.checked; applyFilters(); });

const hybridWork = document.getElementById('hybridWork');
if (hybridWork) hybridWork.addEventListener('change', e => { filters.hybrid = e.target.checked; applyFilters(); });

const salaryMin = document.getElementById('salaryMin');
if (salaryMin) salaryMin.addEventListener('input', e => { filters.salaryMin = e.target.value ? parseInt(e.target.value) * 1000 : null; applyFilters(); });

const salaryMax = document.getElementById('salaryMax');
if (salaryMax) salaryMax.addEventListener('input', e => { filters.salaryMax = e.target.value ? parseInt(e.target.value) * 1000 : null; applyFilters(); });

document.querySelectorAll('.filter-tag').forEach(tag => {
  tag.addEventListener('click', function() {
    this.classList.toggle('active');
    const lang = this.dataset.lang;
    if (this.classList.contains('active')) filters.languages.push(lang);
    else filters.languages = filters.languages.filter(l => l !== lang);
    applyFilters();
  });
});

const noExp = document.getElementById('noExp');
if (noExp) {
  noExp.addEventListener('change', e => {
    if (e.target.checked) filters.experience.push('noexp');
    else filters.experience = filters.experience.filter(exp => exp !== 'noexp');
    applyFilters();
  });
}

const junior = document.getElementById('junior');
if (junior) {
  junior.addEventListener('change', e => {
    if (e.target.checked) filters.experience.push('junior');
    else filters.experience = filters.experience.filter(exp => exp !== 'junior');
    applyFilters();
  });
}

const middle = document.getElementById('middle');
if (middle) {
  middle.addEventListener('change', e => {
    if (e.target.checked) filters.experience.push('middle');
    else filters.experience = filters.experience.filter(exp => exp !== 'middle');
    applyFilters();
  });
}

const senior = document.getElementById('senior');
if (senior) {
  senior.addEventListener('change', e => {
    if (e.target.checked) filters.experience.push('senior');
    else filters.experience = filters.experience.filter(exp => exp !== 'senior');
    applyFilters();
  });
}

const clearFiltersBtn = document.getElementById('clearFilters');
if (clearFiltersBtn) {
  clearFiltersBtn.addEventListener('click', function() {
    const remoteWorkCheck = document.getElementById('remoteWork');
    const officeWorkCheck = document.getElementById('officeWork');
    const hybridWorkCheck = document.getElementById('hybridWork');
    const noExpCheck = document.getElementById('noExp');
    const juniorCheck = document.getElementById('junior');
    const middleCheck = document.getElementById('middle');
    const seniorCheck = document.getElementById('senior');
    const salaryMinInput = document.getElementById('salaryMin');
    const salaryMaxInput = document.getElementById('salaryMax');
    
    if (remoteWorkCheck) remoteWorkCheck.checked = false;
    if (officeWorkCheck) officeWorkCheck.checked = false;
    if (hybridWorkCheck) hybridWorkCheck.checked = false;
    if (noExpCheck) noExpCheck.checked = false;
    if (juniorCheck) juniorCheck.checked = false;
    if (middleCheck) middleCheck.checked = false;
    if (seniorCheck) seniorCheck.checked = false;
    if (salaryMinInput) salaryMinInput.value = '';
    if (salaryMaxInput) salaryMaxInput.value = '';
    
    document.querySelectorAll('.filter-tag').forEach(tag => tag.classList.remove('active'));
    filters = { remote: false, office: false, hybrid: false, salaryMin: null, salaryMax: null, languages: [], experience: [] };
    applyFilters();
  });
}

const searchInput = document.getElementById('searchInput');
if (searchInput) {
  searchInput.addEventListener('input', function(e) {
    void e;
    applyFilters();
  });
}

const langRu = document.getElementById('langRu');
if (langRu) {
  langRu.addEventListener('click', function() {
    const langRuBtn = document.getElementById('langRu');
    const langEnBtn = document.getElementById('langEn');
    if (langRuBtn) langRuBtn.classList.add('active');
    if (langEnBtn) langEnBtn.classList.remove('active');
    updateLanguage('ru');
  });
}

const langEn = document.getElementById('langEn');
if (langEn) {
  langEn.addEventListener('click', function() {
    const langEnBtn = document.getElementById('langEn');
    const langRuBtn = document.getElementById('langRu');
    if (langEnBtn) langEnBtn.classList.add('active');
    if (langRuBtn) langRuBtn.classList.remove('active');
    updateLanguage('en');
  });
}

const chatButton = document.getElementById('chatButton');
if (chatButton) {
  chatButton.addEventListener('click', function() {
    window.dispatchEvent(new CustomEvent('tramplin:open-chat-widget'));
  });
}

const loginBtn = document.getElementById('loginBtn');
if (loginBtn) loginBtn.addEventListener('click', () => openModal('loginModal'));

const registerBtn = document.getElementById('registerBtn');
if (registerBtn) registerBtn.addEventListener('click', () => openModal('registerModal'));

const avatarElement = document.getElementById('userAvatar');
const dropdownElement = document.getElementById('userDropdown');
if (avatarElement && dropdownElement) {
  avatarElement.addEventListener('click', function(e) {
    e.stopPropagation();
    dropdownElement.classList.toggle('active');
  });
  document.addEventListener('click', () => dropdownElement.classList.remove('active'));
  dropdownElement.addEventListener('click', e => e.stopPropagation());
}

const profileMenuItem = document.getElementById('profileMenuItem');
if (profileMenuItem) profileMenuItem.addEventListener('click', () => { window.location.href = 'profile.html'; });

const settingsMenuItem = document.getElementById('settingsMenuItem');
if (settingsMenuItem) settingsMenuItem.addEventListener('click', () => { window.location.href = 'profile.html?tab=settings'; });

const logoutMenuItem = document.getElementById('logoutMenuItem');
if (logoutMenuItem) logoutMenuItem.addEventListener('click', () => { handleLogout(); if (dropdownElement) dropdownElement.classList.remove('active'); });

document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', function(e) {
    if (e.target === this) {
      this.classList.remove('active');
      document.body.classList.remove('modal-open');
    }
  });
});

async function bootstrapOpportunities() {
  await loadLiveOpportunities();
  await loadLiveCandidates();
  if (isEmployerUser() && candidatePreview.length) {
    currentFilter = 'candidate';
    setActiveFilter('candidate');
  } else if (currentFilter === 'candidate') {
    currentFilter = 'all';
    setActiveFilter('all');
  }
  applyRoleAwareSearchUi();
  renderCards(currentFilter);
  if (map) {
    updateMapMarkers(currentFilter);
  }
}
bootstrapOpportunities();
window.addEventListener('tramplin:session-changed', () => {
  bootstrapOpportunities();
});

const cardsContainer = document.getElementById('cardsContainer');
if (cardsContainer) {
  cardsContainer.addEventListener('click', function(e) {
    const card = e.target.closest('.opportunity-card');
    if (!card) return;

    if (card.classList.contains('type-candidate')) {
      const id = parseInt(card.dataset.id, 10);
      if (e.target.closest('.candidate-message-action')) {
        e.preventDefault();
        e.stopPropagation();
        startCandidateChat(id).catch((error) => {
          alert(error instanceof Error ? error.message : (currentLanguage === 'ru' ? 'Не удалось открыть чат.' : 'Could not open chat.'));
        });
        return;
      }
      openCandidateDetailModal(id);
      return;
    }

    if (e.target.closest('.apply-action')) {
      e.preventDefault();
      e.stopPropagation();
      const id = parseInt(card.dataset.id, 10);
      applyToOpportunityById(id);
      return;
    }

    if (e.target.closest('.contact-action')) {
      e.preventDefault();
      e.stopPropagation();
      const id = parseInt(card.dataset.id, 10);
      contactOpportunityById(id);
      return;
    }

    if (e.target.closest('.favorite-action')) {
      e.preventDefault();
      e.stopPropagation();
      const id = parseInt(card.dataset.id, 10);
      const isActive = toggleFavoriteOpportunity(id);
      const button = e.target.closest('.favorite-action');
      button?.classList.toggle('active', isActive);
      return;
    }

    if (e.target.closest('.share-action')) {
      e.preventDefault();
      e.stopPropagation();
      const id = parseInt(card.dataset.id, 10);
      shareOpportunityById(id).catch((error) => {
        alert(error instanceof Error ? error.message : (currentLanguage === 'ru' ? 'Не удалось поделиться карточкой.' : 'Could not share the card.'));
      });
      return;
    }

    const id = parseInt(card.dataset.id);
    const opportunity = opportunities.find((item) => item.id === id);
    if (opportunity) {
      window.location.href = `job.html?type=${opportunity.type}&open=${id}`;
      return;
    }

    const placemark = placemarksById[id];
    if (placemark && map) {
      map.setCenter(placemark.geometry.getCoordinates(), 15, { checkZoomRange: true });
      placemark.balloon.open();
      document.querySelectorAll('.opportunity-card').forEach(c => c.classList.remove('highlight'));
      card.classList.add('highlight');
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });
}

updateLegendActive('all');
updateAvatarForGuest();

const lucideScript = document.createElement('script');
lucideScript.src = 'https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js';
lucideScript.onload = () => {
  if (window.lucide) lucide.createIcons();
};
document.head.appendChild(lucideScript);

let currentStep = 1;
let selectedRole = null;
let verificationMethod = null;

function selectRole(role) {
  selectedRole = role;
  const roleSeeker = document.getElementById('roleSeeker');
  const roleEmployer = document.getElementById('roleEmployer');
  if (roleSeeker) roleSeeker.classList.remove('selected');
  if (roleEmployer) roleEmployer.classList.remove('selected');
  const selectedRoleElement = document.getElementById('role' + role.charAt(0).toUpperCase() + role.slice(1));
  if (selectedRoleElement) selectedRoleElement.classList.add('selected');
  const nextBtn = document.getElementById('nextBtn');
  if (nextBtn) nextBtn.disabled = false;
}

function nextStep() {
  if (currentStep === 1) {
    if (!selectedRole) { alert('Пожалуйста, выберите роль'); return; }
    const step1 = document.getElementById('step1');
    const step2 = document.getElementById('step2');
    if (step1) step1.style.display = 'none';
    if (step2) step2.style.display = 'block';
    updateSteps(2);
    const seekerExtra = document.getElementById('seekerExtra');
    const employerExtra = document.getElementById('employerExtra');
    const roleAlertText = document.getElementById('roleAlertText');
    if (selectedRole === 'seeker') {
      if (seekerExtra) seekerExtra.style.display = 'block';
      if (employerExtra) employerExtra.style.display = 'none';
      if (roleAlertText) roleAlertText.textContent = 'Вы регистрируетесь как соискатель';
    } else {
      if (employerExtra) employerExtra.style.display = 'block';
      if (seekerExtra) seekerExtra.style.display = 'none';
      if (roleAlertText) roleAlertText.textContent = 'Вы регистрируетесь как работодатель';
    }
    currentStep = 2;
  } else if (currentStep === 2) {
    if (!validateStep2()) return;
    window.completeRegistration();
  }
}

function prevStep() {
  if (currentStep === 2) {
    const step2 = document.getElementById('step2');
    const step1 = document.getElementById('step1');
    if (step2) step2.style.display = 'none';
    if (step1) step1.style.display = 'block';
    updateSteps(1);
    currentStep = 1;
  }
}

function updateSteps(step) {
  const steps = document.querySelectorAll('#registerModal .step');
  steps.forEach((s, index) => {
    if (index < step) s.classList.add('active');
    else s.classList.remove('active');
  });
}

function validateStep2() {
  const displayName = document.getElementById('displayName')?.value;
  const email = document.getElementById('email')?.value;
  const password = document.getElementById('password')?.value;
  const confirm = document.getElementById('confirmPassword')?.value;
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
    const companyName = document.getElementById('companyName')?.value;
    if (!companyName) { alert('Введите название компании'); return false; }
    const inn = document.getElementById('inn')?.value;
    if (inn && !isValidInn(inn)) { alert('Введите корректный ИНН (10 или 12 цифр)'); return false; }
  }
  return true;
}

function isValidEmail(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }
function isValidInn(inn) { return /^\d{10}$|^\d{12}$/.test(inn); }

function selectVerificationMethod(method) {
  verificationMethod = method;
  document.querySelectorAll('.verification-method').forEach(m => m.classList.remove('selected'));
  event.currentTarget.classList.add('selected');
  event.currentTarget.querySelector('input[type="radio"]').checked = true;
  document.querySelectorAll('.method-input').forEach(input => input.style.display = 'none');
  const innUpload = document.getElementById('innUpload');
  if (innUpload) innUpload.style.display = 'none';
  const verifyEmail = document.getElementById('verifyEmail');
  const socialUrl = document.getElementById('socialUrl');
  if (method === 'email' && verifyEmail) verifyEmail.style.display = 'block';
  else if (method === 'inn' && innUpload) innUpload.style.display = 'block';
  else if (method === 'linkedin' && socialUrl) socialUrl.style.display = 'block';
}

function updateSeekerPreview() {
  const displayName = document.getElementById('displayName')?.value;
  const email = document.getElementById('email')?.value;
  const university = document.getElementById('university')?.value;
  const previewName = document.getElementById('previewName');
  const previewEmail = document.getElementById('previewEmail');
  const previewUniversity = document.getElementById('previewUniversity');
  if (previewName) previewName.textContent = displayName || '';
  if (previewEmail) previewEmail.textContent = email || '';
  if (previewUniversity) previewUniversity.textContent = university || 'Не указано';
}

function updateEmployerPreview() {
  const companyName = document.getElementById('companyName')?.value;
  const companySite = document.getElementById('companySite')?.value;
  const inn = document.getElementById('inn')?.value;
  const previewCompanyName = document.getElementById('previewCompanyName');
  const previewCompanySite = document.getElementById('previewCompanySite');
  const previewInn = document.getElementById('previewInn');
  if (previewCompanyName) previewCompanyName.textContent = companyName || '';
  if (previewCompanySite) previewCompanySite.textContent = (companySite || '').replace(/^https?:\/\//, '') || 'Не указан';
  if (previewInn) previewInn.textContent = inn || 'Не указан';
}

function completeRegistration() {
  const agreeTerms = document.getElementById('agreeTerms');
  if (!agreeTerms || !agreeTerms.checked) {
    alert('Необходимо согласиться с условиями использования'); return;
  }
  if (selectedRole === 'employer' && !verificationMethod) {
    alert('Пожалуйста, выберите способ верификации компании'); return;
  }
  const userData = {
    role: selectedRole,
    displayName: document.getElementById('displayName')?.value,
    email: document.getElementById('email')?.value,
    ...(selectedRole === 'seeker' ? {
      university: document.getElementById('university')?.value,
      faculty: document.getElementById('faculty')?.value,
      graduation: document.getElementById('graduation')?.value,
      skills: document.getElementById('skills')?.value
    } : {
      companyName: document.getElementById('companyName')?.value,
      companySite: document.getElementById('companySite')?.value,
      inn: document.getElementById('inn')?.value,
      corpEmail: document.getElementById('corpEmail')?.value,
      verificationMethod
    })
  };
  console.log('Регистрация:', userData);
  isLoggedIn = true;
  const avatarElement = document.getElementById('userAvatar');
  if (avatarElement) {
    avatarElement.style.display = 'flex';
    avatarElement.innerHTML = userData.displayName.charAt(0).toUpperCase();
  }
  const loginBtn = document.getElementById('loginBtn');
  const registerBtn = document.getElementById('registerBtn');
  if (loginBtn) loginBtn.style.display = 'none';
  if (registerBtn) registerBtn.style.display = 'none';
  alert(selectedRole === 'employer'
    ? 'Регистрация успешна! После верификации компании вы получите доступ к размещению вакансий.'
    : 'Регистрация успешна! Добро пожаловать на платформу!');
  closeModal('registerModal');
}

function handleSocialLogin(provider) {
  alert(`Регистрация через ${provider}`);
  closeModal('registerModal');
}

document.addEventListener('DOMContentLoaded', function() {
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
});

function resetRegistrationForm() {
  currentStep = 1; selectedRole = null; verificationMethod = null;
  const step1 = document.getElementById('step1');
  const step2 = document.getElementById('step2');
  const step3 = document.getElementById('step3');
  if (step1) step1.style.display = 'block';
  if (step2) step2.style.display = 'none';
  if (step3) step3.style.display = 'none';
  updateSteps(1);
  const roleSeeker = document.getElementById('roleSeeker');
  const roleEmployer = document.getElementById('roleEmployer');
  if (roleSeeker) roleSeeker.classList.remove('selected');
  if (roleEmployer) roleEmployer.classList.remove('selected');
  const nextBtn = document.getElementById('nextBtn');
  if (nextBtn) nextBtn.disabled = true;
  const fields = ['displayName', 'email', 'password', 'confirmPassword', 'university', 'faculty', 'graduation', 'skills', 'companyName', 'companySite', 'inn', 'corpEmail'];
  fields.forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  const agreeTerms = document.getElementById('agreeTerms');
  if (agreeTerms) agreeTerms.checked = false;
}

async function contactOpportunityById(id) {
  const opp = opportunities.find((item) => item.id === id);
  if (!opp) return;

  const token = getSessionToken();
  if (!token) {
    openModal('loginModal');
    return;
  }

  try {
    let participantId = opp.ownerId || null;
    if (!participantId && opp.id) {
      const detailsResponse = await fetch(`/opportunities/${opp.id}`);
      if (detailsResponse.ok) {
        const details = await detailsResponse.json().catch(() => ({}));
        participantId = details.owner_id || null;
      }
    }

    if (participantId) {
      const response = await fetch('/chat/threads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          participant_user_id: participantId,
          opening_message: currentLanguage === 'ru'
            ? `Здравствуйте! Хочу обсудить вакансию "${opp.title?.ru || opp.title?.en || ''}".`
            : `Hello! I would like to discuss the ${opp.type === 'career_event' ? 'event' : 'opportunity'} "${opp.title?.en || opp.title?.ru || ''}".`,
        }),
      });
      if (!response.ok) {
        throw new Error(currentLanguage === 'ru' ? 'Не удалось открыть чат.' : 'Could not open chat.');
      }
      window.dispatchEvent(new CustomEvent('tramplin:open-chat-widget'));
      return;
    }

    if (typeof window.startHireChatWithIdentity === 'function') {
      await window.startHireChatWithIdentity(
        getOpportunityChatIdentity(id),
        currentLanguage === 'ru'
          ? `Здравствуйте! Хочу обсудить вакансию "${opp.title?.ru || opp.title?.en || ''}".`
          : `Hello! I would like to discuss the ${opp.type === 'career_event' ? 'event' : 'opportunity'} "${opp.title?.en || opp.title?.ru || ''}".`
      );
      return;
    }

    alert(currentLanguage === 'ru' ? 'Чат пока недоступен.' : 'Chat is unavailable.');
  } catch (error) {
    alert(error instanceof Error ? error.message : (currentLanguage === 'ru' ? 'Не удалось открыть чат.' : 'Could not open chat.'));
  }
}
