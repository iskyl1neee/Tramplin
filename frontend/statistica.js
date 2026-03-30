let statsData = {
  totalUsers: 1247,
  totalVacancies: 326,
  totalInternships: 89,
  totalMentorships: 45,
  successRate: 89,
  totalCompanies: 48,
  monthlyApplications: [45, 52, 68, 74, 89, 102, 118, 134, 156, 178, 195, 210],
  monthlyEmployments: [28, 35, 42, 48, 56, 67, 78, 89, 102, 118, 134, 156],
  typesDistribution: {
    vacancy: 326,
    internship: 89,
    mentorship: 45
  },
  skillsTop: [
    { name: 'JavaScript', nameEn: 'JavaScript', count: 456 },
    { name: 'Python', nameEn: 'Python', count: 389 },
    { name: 'TypeScript', nameEn: 'TypeScript', count: 312 },
    { name: 'React', nameEn: 'React', count: 278 },
    { name: 'Java', nameEn: 'Java', count: 234 }
  ],
  topCompanies: [
    { name: 'Яндекс', nameEn: 'Yandex', count: 45 },
    { name: 'VK', nameEn: 'VK', count: 32 },
    { name: 'Тинькофф', nameEn: 'Tinkoff', count: 28 },
    { name: 'Ozon', nameEn: 'Ozon', count: 24 },
    { name: 'Сбер', nameEn: 'Sber', count: 21 }
  ],
  cityStats: [
    { name: 'Москва', nameEn: 'Moscow', count: 234 },
    { name: 'Санкт-Петербург', nameEn: 'Saint Petersburg', count: 156 },
    { name: 'Новосибирск', nameEn: 'Novosibirsk', count: 89 },
    { name: 'Екатеринбург', nameEn: 'Yekaterinburg', count: 67 },
    { name: 'Казань', nameEn: 'Kazan', count: 54 }
  ],
  recentApplications: [
    { date: '2026-03-23', user: 'Александр П.', userEn: 'Alexander P.', vacancy: 'Frontend Developer', company: 'Яндекс', companyEn: 'Yandex', status: 'approved' },
    { date: '2026-03-22', user: 'Мария И.', userEn: 'Maria I.', vacancy: 'Backend Intern', company: 'VK', companyEn: 'VK', status: 'pending' },
    { date: '2026-03-22', user: 'Дмитрий С.', userEn: 'Dmitry S.', vacancy: 'iOS Developer', company: 'Avito', companyEn: 'Avito', status: 'approved' },
    { date: '2026-03-21', user: 'Елена К.', userEn: 'Elena K.', vacancy: 'ML Engineer', company: 'Тинькофф', companyEn: 'Tinkoff', status: 'pending' },
    { date: '2026-03-21', user: 'Иван С.', userEn: 'Ivan S.', vacancy: 'QA Engineer', company: 'Ozon', companyEn: 'Ozon', status: 'rejected' },
    { date: '2026-03-20', user: 'Ольга С.', userEn: 'Olga S.', vacancy: 'Java Developer', company: 'SberTech', companyEn: 'SberTech', status: 'approved' }
  ]
};

const translations = {
  ru: {
    statsTitle: 'Аналитика платформы',
    statsSubtitle: 'Статистика трудоустройства, активности и динамика развития',
    periodYear: 'За год',
    periodMonth: 'За месяц',
    periodWeek: 'За неделю',
    exportText: 'Экспорт отчёта',
    totalUsersLabel: 'Всего пользователей',
    totalVacanciesLabel: 'Вакансий',
    totalInternshipsLabel: 'Стажировок',
    totalMentorshipsLabel: 'Программ менторства',
    successRateLabel: 'Успешных трудоустройств',
    totalCompaniesLabel: 'IT-компаний',
    employmentChartTitle: 'Динамика трудоустройства',
    typesChartTitle: 'Распределение по типам',
    skillsChartTitle: 'Топ-5 навыков',
    activityChartTitle: 'Активность пользователей',
    topCompaniesTitle: 'Топ компаний по количеству вакансий',
    cityStatsTitle: 'География вакансий',
    applicationsTitle: 'Последние отклики',
    thDate: 'Дата',
    thUser: 'Пользователь',
    thVacancy: 'Вакансия',
    thCompany: 'Компания',
    thStatus: 'Статус',
    statusApproved: 'Принят',
    statusPending: 'На рассмотрении',
    statusRejected: 'Отказ',
    applications: 'откликов',
    vacancies: 'вакансий',
    chatText: 'Чат соискателей',
    navAllOpportunities: 'Все возможности',
    navAbout: 'О платформе',
    login: 'Войти',
    register: 'Регистрация',
    loginTitle: 'Вход в аккаунт',
    loginSubtitle: 'Войдите, чтобы продолжить',
    loginEmailLabel: 'Email',
    loginPhoneLabel: 'Номер телефона',
    loginPasswordLabel: 'Пароль',
    rememberText: 'Запомнить меня',
    forgotPassword: 'Забыли пароль?',
    orText: 'или',
    noAccountText: 'Нет аккаунта?',
    registerLink: 'Зарегистрироваться',
    profile: 'Профиль',
    settings: 'Настройки',
    logout: 'Выйти',
    footerCopyright: '© 2026 Трамплин. Все права защищены.',
    footerVacancies: 'Вакансии',
    footerInternships: 'Стажировки',
    footerMentorship: 'Менторство',
    footerPostJob: 'Разместить вакансию',
    footerSearch: 'Поиск кандидатов',
    footerCareerCenter: 'Карьерный центр',
    footerPartnership: 'Партнёрство',
    footerStatistics: 'Статистика',
    chatAlert: 'Чат соискателей откроется позже',
    loginSuccess: 'Вход выполнен успешно!',
    logoutSuccess: 'Вы вышли из аккаунта',
    fillAllFields: 'Пожалуйста, заполните все поля',
    googleLogin: 'Вход через Google',
    githubLogin: 'Вход через GitHub',
    exportSuccess: 'Отчёт экспортирован'
  },
  en: {
    statsTitle: 'Platform Analytics',
    statsSubtitle: 'Employment statistics, activity and development dynamics',
    periodYear: 'Year',
    periodMonth: 'Month',
    periodWeek: 'Week',
    exportText: 'Export report',
    totalUsersLabel: 'Total users',
    totalVacanciesLabel: 'Vacancies',
    totalInternshipsLabel: 'Internships',
    totalMentorshipsLabel: 'Mentorship programs',
    successRateLabel: 'Successful placements',
    totalCompaniesLabel: 'IT companies',
    employmentChartTitle: 'Employment dynamics',
    typesChartTitle: 'Distribution by type',
    skillsChartTitle: 'Top 5 skills',
    activityChartTitle: 'User activity',
    topCompaniesTitle: 'Top companies by vacancies',
    cityStatsTitle: 'Vacancy geography',
    applicationsTitle: 'Recent applications',
    thDate: 'Date',
    thUser: 'User',
    thVacancy: 'Vacancy',
    thCompany: 'Company',
    thStatus: 'Status',
    statusApproved: 'Approved',
    statusPending: 'Pending',
    statusRejected: 'Rejected',
    applications: 'applications',
    vacancies: 'vacancies',
    chatText: 'Chat',
    navAllOpportunities: 'All opportunities',
    navAbout: 'About',
    login: 'Login',
    register: 'Sign up',
    loginTitle: 'Login',
    loginSubtitle: 'Sign in to continue',
    loginEmailLabel: 'Email',
    loginPhoneLabel: 'Phone number',
    loginPasswordLabel: 'Password',
    rememberText: 'Remember me',
    forgotPassword: 'Forgot password?',
    orText: 'or',
    noAccountText: 'No account?',
    registerLink: 'Sign up',
    profile: 'Profile',
    settings: 'Settings',
    logout: 'Logout',
    footerCopyright: '© 2026 Tramplin. All rights reserved.',
    footerVacancies: 'Vacancies',
    footerInternships: 'Internships',
    footerMentorship: 'Mentorship',
    footerPostJob: 'Post a job',
    footerSearch: 'Search candidates',
    footerCareerCenter: 'Career center',
    footerPartnership: 'Partnership',
    footerStatistics: 'Statistics',
    chatAlert: 'Chat will be available soon',
    loginSuccess: 'Login successful!',
    logoutSuccess: 'You have been logged out',
    fillAllFields: 'Please fill in all fields',
    googleLogin: 'Google login',
    githubLogin: 'GitHub login',
    exportSuccess: 'Report exported'
  }
};

let currentLanguage = 'ru';
let isLoggedIn = false;
let currentPeriod = 'year';
let charts = {};

function updateLanguage(lang) {
  currentLanguage = lang;
  const t = translations[lang];
  
  document.getElementById('statsTitle').textContent = t.statsTitle;
  document.getElementById('statsSubtitle').textContent = t.statsSubtitle;
  document.getElementById('periodYear').textContent = t.periodYear;
  document.getElementById('periodMonth').textContent = t.periodMonth;
  document.getElementById('periodWeek').textContent = t.periodWeek;
  document.getElementById('exportText').textContent = t.exportText;
  
  document.getElementById('totalUsersLabel').textContent = t.totalUsersLabel;
  document.getElementById('totalVacanciesLabel').textContent = t.totalVacanciesLabel;
  document.getElementById('totalInternshipsLabel').textContent = t.totalInternshipsLabel;
  document.getElementById('totalMentorshipsLabel').textContent = t.totalMentorshipsLabel;
  document.getElementById('successRateLabel').textContent = t.successRateLabel;
  document.getElementById('totalCompaniesLabel').textContent = t.totalCompaniesLabel;
  
  document.getElementById('employmentChartTitle').textContent = t.employmentChartTitle;
  document.getElementById('typesChartTitle').textContent = t.typesChartTitle;
  document.getElementById('skillsChartTitle').textContent = t.skillsChartTitle;
  document.getElementById('activityChartTitle').textContent = t.activityChartTitle;
  
  document.getElementById('topCompaniesTitle').textContent = t.topCompaniesTitle;
  document.getElementById('cityStatsTitle').textContent = t.cityStatsTitle;
  document.getElementById('applicationsTitle').textContent = t.applicationsTitle;
  
  document.getElementById('thDate').textContent = t.thDate;
  document.getElementById('thUser').textContent = t.thUser;
  document.getElementById('thVacancy').textContent = t.thVacancy;
  document.getElementById('thCompany').textContent = t.thCompany;
  document.getElementById('thStatus').textContent = t.thStatus;
  
  document.getElementById('chatText').textContent = t.chatText;
  document.getElementById('navAllOpportunities').textContent = t.navAllOpportunities;
  document.getElementById('navAbout').textContent = t.navAbout;
  document.getElementById('loginBtn').textContent = t.login;
  document.getElementById('registerBtn').textContent = t.register;
  
  document.getElementById('loginTitle').textContent = t.loginTitle;
  document.getElementById('loginSubtitle').textContent = t.loginSubtitle;
  document.getElementById('loginEmailLabel').textContent = t.loginEmailLabel;
  document.getElementById('loginPhoneLabel').textContent = t.loginPhoneLabel;
  document.getElementById('loginPasswordLabel').textContent = t.loginPasswordLabel;
  document.getElementById('rememberText').textContent = t.rememberText;
  document.getElementById('forgotPassword').textContent = t.forgotPassword;
  document.getElementById('orText').textContent = t.orText;
  document.getElementById('noAccountText').textContent = t.noAccountText;
  document.getElementById('registerLink').textContent = t.registerLink;
  document.getElementById('loginSubmit').textContent = t.login;
  
  document.getElementById('profileMenuItem').textContent = t.profile;
  document.getElementById('settingsMenuItem').textContent = t.settings;
  document.getElementById('logoutMenuItem').textContent = t.logout;
  
  document.getElementById('footerCopyright').textContent = t.footerCopyright;
  const footerVacancies = document.getElementById('footerVacancies');
  const footerInternships = document.getElementById('footerInternships');
  const footerMentorship = document.getElementById('footerMentorship');
  const footerPostJob = document.getElementById('footerPostJob');
  const footerSearch = document.getElementById('footerSearch');
  const footerCareerCenter = document.getElementById('footerCareerCenter');
  const footerPartnership = document.getElementById('footerPartnership');
  const footerStatistics = document.getElementById('footerStatistics');
  if (footerVacancies) footerVacancies.textContent = t.footerVacancies;
  if (footerInternships) footerInternships.textContent = t.footerInternships;
  if (footerMentorship) footerMentorship.textContent = t.footerMentorship;
  if (footerPostJob) footerPostJob.textContent = t.footerPostJob;
  if (footerSearch) footerSearch.textContent = t.footerSearch;
  if (footerCareerCenter) footerCareerCenter.textContent = t.footerCareerCenter;
  if (footerPartnership) footerPartnership.textContent = t.footerPartnership;
  if (footerStatistics) footerStatistics.textContent = t.footerStatistics;
  
  updateCompanyStats();
  updateCityStats();
  updateApplicationsTable();
  updateChartsLabels();
  updateMetrics();
}

function updateMetrics() {
  document.getElementById('totalUsers').textContent = statsData.totalUsers;
  document.getElementById('totalVacancies').textContent = statsData.totalVacancies;
  document.getElementById('totalInternships').textContent = statsData.totalInternships;
  document.getElementById('totalMentorships').textContent = statsData.totalMentorships;
  document.getElementById('successRate').textContent = statsData.successRate + '%';
  document.getElementById('totalCompanies').textContent = statsData.totalCompanies;
}

function updateCompanyStats() {
  const container = document.getElementById('topCompanies');
  const t = translations[currentLanguage];
  container.innerHTML = statsData.topCompanies.map(company => `
    <div class="stat-item">
      <span class="stat-name">${currentLanguage === 'ru' ? company.name : company.nameEn}</span>
      <span class="stat-count">${company.count} ${t.vacancies}</span>
    </div>
  `).join('');
}

function updateCityStats() {
  const container = document.getElementById('cityStats');
  const t = translations[currentLanguage];
  container.innerHTML = statsData.cityStats.map(city => `
    <div class="stat-item">
      <span class="stat-name">${currentLanguage === 'ru' ? city.name : city.nameEn}</span>
      <span class="stat-count">${city.count} ${t.vacancies}</span>
    </div>
  `).join('');
}

function updateApplicationsTable() {
  const tbody = document.querySelector('#applicationsTable tbody');
  const t = translations[currentLanguage];
  const statusMap = {
    approved: t.statusApproved,
    pending: t.statusPending,
    rejected: t.statusRejected
  };
  const statusClassMap = {
    approved: 'status-approved',
    pending: 'status-pending',
    rejected: 'status-rejected'
  };
  
  tbody.innerHTML = statsData.recentApplications.map(app => `
    <tr>
      <td>${app.date}</td>
      <td>${currentLanguage === 'ru' ? app.user : app.userEn}</td>
      <td>${app.vacancy}</td>
      <td>${currentLanguage === 'ru' ? app.company : app.companyEn}</td>
      <td><span class="status-badge ${statusClassMap[app.status]}">${statusMap[app.status]}</span></td>
     </tr>
  `).join('');
}

function updateChartsLabels() {
  const t = translations[currentLanguage];
  const months = currentLanguage === 'ru' 
    ? ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек']
    : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const weekDays = currentLanguage === 'ru'
    ? ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']
    : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const typesLabels = currentLanguage === 'ru'
    ? ['Вакансии', 'Стажировки', 'Менторство']
    : ['Vacancies', 'Internships', 'Mentorship'];
  const skillsLabels = statsData.skillsTop.map(s => currentLanguage === 'ru' ? s.name : s.nameEn);
  const activityData = currentLanguage === 'ru'
    ? [156, 178, 203, 245, 289, 312, 298]
    : [156, 178, 203, 245, 289, 312, 298];
  
  if (charts.employment) {
    charts.employment.data.labels = months;
    charts.employment.data.datasets[0].label = currentLanguage === 'ru' ? 'Отклики' : 'Applications';
    charts.employment.data.datasets[1].label = currentLanguage === 'ru' ? 'Трудоустройства' : 'Employments';
    charts.employment.update();
  }
  
  if (charts.types) {
    charts.types.data.labels = typesLabels;
    charts.types.update();
  }
  
  if (charts.skills) {
    charts.skills.data.labels = skillsLabels;
    charts.skills.update();
  }
  
  if (charts.activity) {
    charts.activity.data.labels = weekDays;
    charts.activity.data.datasets[0].data = activityData;
    charts.activity.update();
  }
}

function createCharts() {
  const months = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'];
  const weekDays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  const typesLabels = ['Вакансии', 'Стажировки', 'Менторство'];
  const skillsLabels = statsData.skillsTop.map(s => s.name);
  
  const employmentCtx = document.getElementById('employmentChart').getContext('2d');
  charts.employment = new Chart(employmentCtx, {
    type: 'line',
    data: {
      labels: months,
      datasets: [
        {
          label: 'Отклики',
          data: statsData.monthlyApplications,
          borderColor: '#6366F1',
          backgroundColor: 'rgba(99, 102, 241, 0.1)',
          tension: 0.4,
          fill: true
        },
        {
          label: 'Трудоустройства',
          data: statsData.monthlyEmployments,
          borderColor: '#10B981',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          tension: 0.4,
          fill: true
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          labels: { color: '#94A3B8' }
        }
      },
      scales: {
        y: {
          grid: { color: 'rgba(148, 163, 184, 0.1)' },
          ticks: { color: '#94A3B8' }
        },
        x: {
          grid: { color: 'rgba(148, 163, 184, 0.1)' },
          ticks: { color: '#94A3B8' }
        }
      }
    }
  });
  
  const typesCtx = document.getElementById('typesChart').getContext('2d');
  charts.types = new Chart(typesCtx, {
    type: 'doughnut',
    data: {
      labels: typesLabels,
      datasets: [{
        data: [statsData.typesDistribution.vacancy, statsData.typesDistribution.internship, statsData.typesDistribution.mentorship],
        backgroundColor: ['#10B981', '#F59E0B', '#8B5CF6'],
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          labels: { color: '#94A3B8' }
        }
      }
    }
  });
  
  const skillsCtx = document.getElementById('skillsChart').getContext('2d');
  charts.skills = new Chart(skillsCtx, {
    type: 'bar',
    data: {
      labels: skillsLabels,
      datasets: [{
        label: 'Количество упоминаний',
        data: statsData.skillsTop.map(s => s.count),
        backgroundColor: '#6366F1',
        borderRadius: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          labels: { color: '#94A3B8' }
        }
      },
      scales: {
        y: {
          grid: { color: 'rgba(148, 163, 184, 0.1)' },
          ticks: { color: '#94A3B8' }
        },
        x: {
          grid: { display: false },
          ticks: { color: '#94A3B8' }
        }
      }
    }
  });
  
  const activityCtx = document.getElementById('activityChart').getContext('2d');
  charts.activity = new Chart(activityCtx, {
    type: 'line',
    data: {
      labels: weekDays,
      datasets: [{
        label: 'Активных пользователей',
        data: [156, 178, 203, 245, 289, 312, 298],
        borderColor: '#8B5CF6',
        backgroundColor: 'rgba(139, 92, 246, 0.1)',
        tension: 0.4,
        fill: true
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          labels: { color: '#94A3B8' }
        }
      },
      scales: {
        y: {
          grid: { color: 'rgba(148, 163, 184, 0.1)' },
          ticks: { color: '#94A3B8' }
        },
        x: {
          grid: { display: false },
          ticks: { color: '#94A3B8' }
        }
      }
    }
  });
}

function exportReport() {
  const t = translations[currentLanguage];
  const reportData = {
    generated: new Date().toISOString(),
    language: currentLanguage,
    metrics: {
      totalUsers: statsData.totalUsers,
      totalVacancies: statsData.totalVacancies,
      totalInternships: statsData.totalInternships,
      totalMentorships: statsData.totalMentorships,
      successRate: statsData.successRate,
      totalCompanies: statsData.totalCompanies
    },
    topCompanies: statsData.topCompanies.map(c => ({ name: c.name, nameEn: c.nameEn, count: c.count })),
    cityStats: statsData.cityStats.map(c => ({ name: c.name, nameEn: c.nameEn, count: c.count })),
    skillsTop: statsData.skillsTop
  };
  
  const dataStr = JSON.stringify(reportData, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `tramplin_stats_${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  
  alert(t.exportSuccess);
}

function updatePeriod(period) {
  currentPeriod = period;
  document.querySelectorAll('.period-btn').forEach(btn => {
    if (btn.dataset.period === period) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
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
    alert(t.fillAllFields);
    return;
  }
  isLoggedIn = true;
  updateAvatarForLoggedIn();
  alert(t.loginSuccess);
  closeModal('loginModal');
};

window.handleGoogleLogin = function() {
  const t = translations[currentLanguage];
  alert(t.googleLogin);
  isLoggedIn = true;
  updateAvatarForLoggedIn();
  closeModal('loginModal');
};

window.handleGithubLogin = function() {
  const t = translations[currentLanguage];
  alert(t.githubLogin);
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
  const t = translations[currentLanguage];
  isLoggedIn = false;
  updateAvatarForGuest();
  alert(t.logoutSuccess);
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
  updateMetrics();
  updateCompanyStats();
  updateCityStats();
  updateApplicationsTable();
  createCharts();
  
  document.querySelectorAll('.period-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      updatePeriod(btn.dataset.period);
    });
  });
  
  document.getElementById('exportStats').addEventListener('click', exportReport);
  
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
    const t = translations[currentLanguage];
    alert(t.chatAlert);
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
});