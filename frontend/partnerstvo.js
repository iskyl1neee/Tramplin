
let partners = [
  {
    id: 1,
    name: 'Яндекс',
    nameEn: 'Yandex',
    logo: 'Я',
    industry: 'it',
    offers: ['office_tour', 'lectures', 'internships', 'projects'],
    offerDetails: {
      office_tour: {
        title: 'Экскурсии в офис',
        titleEn: 'Office Tours',
        description: 'Для студентов 3-4 курсов технических специальностей. Знакомство с работой крупнейшей IT-компании, посещение лабораторий, встреча с разработчиками.',
        descriptionEn: 'For 3rd-4th year students of technical specialties. Introduction to the work of the largest IT company, visits to laboratories, meetings with developers.',
        conditions: ['Предварительная регистрация', 'Группы до 20 человек', 'Проводятся раз в месяц'],
        conditionsEn: ['Pre-registration required', 'Groups up to 20 people', 'Held once a month']
      },
      lectures: {
        title: 'Лекции и мастер-классы',
        titleEn: 'Lectures and Workshops',
        description: 'Серия лекций от ведущих специалистов Яндекса по машинному обучению, системному программированию и фронтенд-разработке.',
        descriptionEn: 'A series of lectures from leading Yandex specialists on machine learning, system programming, and frontend development.',
        conditions: ['Онлайн и офлайн форматы', 'Сертификаты участникам', 'Запись лекций доступна на YouTube'],
        conditionsEn: ['Online and offline formats', 'Certificates for participants', 'Lecture recordings available on YouTube']
      },
      internships: {
        title: 'Стажировки для студентов',
        titleEn: 'Internships for Students',
        description: 'Летняя и осенняя стажировки с погружением в реальные проекты. Наставничество, возможность трудоустройства.',
        descriptionEn: 'Summer and autumn internships with immersion in real projects. Mentorship, employment opportunities.',
        conditions: ['Для студентов 3-4 курсов', 'Оплачиваемая стажировка', 'Длительность 2-3 месяца'],
        conditionsEn: ['For 3rd-4th year students', 'Paid internship', 'Duration 2-3 months']
      },
      projects: {
        title: 'Совместные проекты / хакатоны',
        titleEn: 'Joint Projects / Hackathons',
        description: 'Ежегодный хакатон «Яндекс.Лицей» и конкурсы студенческих проектов с призовым фондом.',
        descriptionEn: 'Annual Yandex.Lyceum hackathon and student project competitions with prize money.',
        conditions: ['Командное участие', 'Онлайн-формат', 'Призы и стажировки для победителей'],
        conditionsEn: ['Team participation', 'Online format', 'Prizes and internships for winners']
      }
    },
    description: 'Яндекс активно сотрудничает с вузами, предлагая студентам возможность познакомиться с реальными задачами IT-индустрии, пройти стажировки и получить менторскую поддержку.',
    descriptionEn: 'Yandex actively cooperates with universities, offering students the opportunity to get acquainted with real IT industry tasks, complete internships, and receive mentorship support.',
    location: 'Москва, Санкт-Петербург, Екатеринбург, Новосибирск',
    locationEn: 'Moscow, Saint Petersburg, Yekaterinburg, Novosibirsk',
    contact: 'education@yandex-team.ru'
  },
  {
    id: 2,
    name: 'VK',
    nameEn: 'VK',
    logo: 'V',
    industry: 'it',
    offers: ['office_tour', 'lectures', 'internships', 'mentorship'],
    offerDetails: {
      office_tour: {
        title: 'Экскурсии в офис',
        titleEn: 'Office Tours',
        description: 'Экскурсии в офисы VK в Москве и Санкт-Петербурге. Знакомство с работой социальных сетей и сервисов.',
        descriptionEn: 'Tours of VK offices in Moscow and Saint Petersburg. Introduction to the work of social networks and services.',
        conditions: ['Для студентов IT-специальностей', 'Группы до 15 человек', 'Только по предварительной записи'],
        conditionsEn: ['For IT students', 'Groups up to 15 people', 'By appointment only']
      },
      lectures: {
        title: 'Лекции и мастер-классы',
        titleEn: 'Lectures and Workshops',
        description: 'Цикл лекций «VK Education»: мобильная разработка, DevOps, аналитика данных.',
        descriptionEn: 'VK Education lecture series: mobile development, DevOps, data analytics.',
        conditions: ['Бесплатно', 'Запись лекций доступна', 'Возможность задать вопросы экспертам'],
        conditionsEn: ['Free', 'Lecture recordings available', 'Opportunity to ask questions to experts']
      },
      internships: {
        title: 'Стажировки для студентов',
        titleEn: 'Internships for Students',
        description: 'Стажировки в VK для студентов 3-4 курсов и выпускников. Проекты по backend, frontend, ML, iOS, Android.',
        descriptionEn: 'Internships at VK for 3rd-4th year students and graduates. Projects in backend, frontend, ML, iOS, Android.',
        conditions: ['Оплачиваемая стажировка', 'Длительность от 3 месяцев', 'Возможность оффера'],
        conditionsEn: ['Paid internship', 'Duration from 3 months', 'Job offer opportunity']
      },
      mentorship: {
        title: 'Менторство / карьерные консультации',
        titleEn: 'Mentorship / Career Consultations',
        description: 'Программа менторства от senior-разработчиков VK. Помощь в развитии, code review, подготовка к собеседованиям.',
        descriptionEn: 'Mentorship program from VK senior developers. Help with development, code review, interview preparation.',
        conditions: ['Для студентов старших курсов', 'Длительность 2 месяца', 'Индивидуальный план'],
        conditionsEn: ['For senior students', 'Duration 2 months', 'Individual plan']
      }
    },
    description: 'VK открывает двери для студентов: экскурсии, лекции от лидеров индустрии, оплачиваемые стажировки и менторская поддержка.',
    descriptionEn: 'VK opens doors for students: tours, lectures from industry leaders, paid internships, and mentorship support.',
    location: 'Москва, Санкт-Петербург',
    locationEn: 'Moscow, Saint Petersburg',
    contact: 'students@vk.team'
  },
  {
    id: 3,
    name: 'Тинькофф',
    nameEn: 'Tinkoff',
    logo: 'Т',
    industry: 'finance',
    offers: ['lectures', 'internships', 'mentorship', 'projects'],
    offerDetails: {
      lectures: {
        title: 'Лекции и мастер-классы',
        titleEn: 'Lectures and Workshops',
        description: '«Тинькофф Образование»: курсы по финансовым технологиям, Java, Python, Data Science.',
        descriptionEn: 'Tinkoff Education: courses in financial technology, Java, Python, Data Science.',
        conditions: ['Онлайн-курсы', 'Сертификация', 'Доступ к записям'],
        conditionsEn: ['Online courses', 'Certification', 'Access to recordings']
      },
      internships: {
        title: 'Стажировки для студентов',
        titleEn: 'Internships for Students',
        description: 'Стажировки в направлениях: разработка, аналитика, дизайн, продукт. Работа над реальными задачами.',
        descriptionEn: 'Internships in areas: development, analytics, design, product. Work on real tasks.',
        conditions: ['Оплачиваемая стажировка', 'Гибкий график', 'Возможность удалённой работы'],
        conditionsEn: ['Paid internship', 'Flexible schedule', 'Remote work opportunity']
      },
      mentorship: {
        title: 'Менторство / карьерные консультации',
        titleEn: 'Mentorship / Career Consultations',
        description: 'Персональные менторы из числа ведущих специалистов Тинькофф. Помощь в выборе специализации, подготовка к интервью.',
        descriptionEn: 'Personal mentors from among Tinkoff\'s leading specialists. Help in choosing specialization, interview preparation.',
        conditions: ['Бесплатно', 'Для студентов 3-4 курсов', 'Длительность 3 месяца'],
        conditionsEn: ['Free', 'For 3rd-4th year students', 'Duration 3 months']
      },
      projects: {
        title: 'Совместные проекты / хакатоны',
        titleEn: 'Joint Projects / Hackathons',
        description: 'Хакатон Tinkoff FinTech Challenge, конкурсы студенческих стартапов.',
        descriptionEn: 'Tinkoff FinTech Challenge hackathon, student startup competitions.',
        conditions: ['Призовой фонд', 'Возможность трудоустройства', 'Онлайн-формат'],
        conditionsEn: ['Prize fund', 'Employment opportunity', 'Online format']
      }
    },
    description: 'Тинькофф предлагает студентам бесплатные образовательные программы, оплачиваемые стажировки и участие в хакатонах с призовым фондом.',
    descriptionEn: 'Tinkoff offers students free educational programs, paid internships, and participation in hackathons with prize money.',
    location: 'Москва, удалённо',
    locationEn: 'Moscow, remote',
    contact: 'education@tinkoff.ru'
  },
  {
    id: 4,
    name: 'Ozon',
    nameEn: 'Ozon',
    logo: 'O',
    industry: 'ecom',
    offers: ['office_tour', 'internships', 'projects'],
    offerDetails: {
      office_tour: {
        title: 'Экскурсии в офис',
        titleEn: 'Office Tours',
        description: 'Экскурсии в центральный офис Ozon в Москве. Знакомство с IT-инфраструктурой крупнейшего маркетплейса.',
        descriptionEn: 'Tours of Ozon\'s central office in Moscow. Introduction to the IT infrastructure of the largest marketplace.',
        conditions: ['Для студентов технических специальностей', 'Группы до 20 человек', 'По предварительной записи'],
        conditionsEn: ['For technical students', 'Groups up to 20 people', 'By appointment']
      },
      internships: {
        title: 'Стажировки для студентов',
        titleEn: 'Internships for Students',
        description: 'Стажировки в командах разработки, аналитики, QA, DevOps. Участие в реальных проектах.',
        descriptionEn: 'Internships in development, analytics, QA, DevOps teams. Participation in real projects.',
        conditions: ['Оплачиваемая стажировка', 'Длительность 2-4 месяца', 'Возможность оффера'],
        conditionsEn: ['Paid internship', 'Duration 2-4 months', 'Job offer opportunity']
      },
      projects: {
        title: 'Совместные проекты / хакатоны',
        titleEn: 'Joint Projects / Hackathons',
        description: 'Хакатоны по оптимизации логистики, разработке новых функций для маркетплейса.',
        descriptionEn: 'Hackathons on logistics optimization, developing new features for the marketplace.',
        conditions: ['Командное участие', 'Призы', 'Приглашение на стажировку'],
        conditionsEn: ['Team participation', 'Prizes', 'Internship invitation']
      }
    },
    description: 'Ozon приглашает студентов посетить офис, пройти стажировку и принять участие в хакатонах для решения реальных бизнес-задач.',
    descriptionEn: 'Ozon invites students to visit the office, complete an internship, and participate in hackathons to solve real business problems.',
    location: 'Москва, удалённо',
    locationEn: 'Moscow, remote',
    contact: 'career@ozon.ru'
  },
  {
    id: 5,
    name: 'Сбер',
    nameEn: 'Sber',
    logo: 'С',
    industry: 'finance',
    offers: ['lectures', 'internships', 'projects', 'mentorship'],
    offerDetails: {
      lectures: {
        title: 'Лекции и мастер-классы',
        titleEn: 'Lectures and Workshops',
        description: 'СберУниверситет: открытые лекции по искусственному интеллекту, кибербезопасности, управлению проектами.',
        descriptionEn: 'SberUniversity: open lectures on artificial intelligence, cybersecurity, project management.',
        conditions: ['Бесплатно', 'Онлайн и офлайн', 'Сертификаты'],
        conditionsEn: ['Free', 'Online and offline', 'Certificates']
      },
      internships: {
        title: 'Стажировки для студентов',
        titleEn: 'Internships for Students',
        description: 'Стажировки в SberTech, SberDevices, SberAI. Работа над инновационными проектами.',
        descriptionEn: 'Internships at SberTech, SberDevices, SberAI. Work on innovative projects.',
        conditions: ['Оплачиваемая стажировка', 'Наставничество', 'Трудоустройство лучших'],
        conditionsEn: ['Paid internship', 'Mentorship', 'Employment for the best']
      },
      projects: {
        title: 'Совместные проекты / хакатоны',
        titleEn: 'Joint Projects / Hackathons',
        description: 'Хакатоны «Цифровой прорыв», конкурсы стартапов, акселераторы.',
        descriptionEn: 'Digital Breakthrough hackathons, startup competitions, accelerators.',
        conditions: ['Призовой фонд', 'Менторская поддержка', 'Инвестиции в проекты'],
        conditionsEn: ['Prize fund', 'Mentorship support', 'Investments in projects']
      },
      mentorship: {
        title: 'Менторство / карьерные консультации',
        titleEn: 'Mentorship / Career Consultations',
        description: 'Программа «Сбер.Ментор» для студентов и молодых специалистов.',
        descriptionEn: 'Sber.Mentor program for students and young professionals.',
        conditions: ['Бесплатно', 'Индивидуальный подход', 'Длительность 3 месяца'],
        conditionsEn: ['Free', 'Individual approach', 'Duration 3 months']
      }
    },
    description: 'Сбер поддерживает образовательные инициативы, проводит стажировки, хакатоны и менторские программы для студентов.',
    descriptionEn: 'Sber supports educational initiatives, conducts internships, hackathons, and mentorship programs for students.',
    location: 'Москва, Санкт-Петербург, Новосибирск, удалённо',
    locationEn: 'Moscow, Saint Petersburg, Novosibirsk, remote',
    contact: 'students@sberbank.ru'
  },
  {
    id: 6,
    name: 'Wildberries',
    nameEn: 'Wildberries',
    logo: 'W',
    industry: 'ecom',
    offers: ['office_tour', 'internships'],
    offerDetails: {
      office_tour: {
        title: 'Экскурсии в офис',
        titleEn: 'Office Tours',
        description: 'Посещение штаб-квартиры Wildberries, знакомство с процессами разработки и логистики.',
        descriptionEn: 'Visit to Wildberries headquarters, introduction to development and logistics processes.',
        conditions: ['Для студентов старших курсов', 'Группы до 15 человек', 'Предварительная регистрация'],
        conditionsEn: ['For senior students', 'Groups up to 15 people', 'Pre-registration']
      },
      internships: {
        title: 'Стажировки для студентов',
        titleEn: 'Internships for Students',
        description: 'Стажировки в IT-департаменте, аналитическом центре, отделе тестирования.',
        descriptionEn: 'Internships in IT department, analytics center, testing department.',
        conditions: ['Оплачиваемая стажировка', 'Длительность 3 месяца', 'Возможность трудоустройства'],
        conditionsEn: ['Paid internship', 'Duration 3 months', 'Employment opportunity']
      }
    },
    description: 'Wildberries предлагает студентам познакомиться с работой маркетплейса изнутри и пройти стажировку в одном из крупнейших e-commerce проектов.',
    descriptionEn: 'Wildberries offers students to get acquainted with the work of the marketplace from the inside and complete an internship in one of the largest e-commerce projects.',
    location: 'Москва',
    locationEn: 'Moscow',
    contact: 'hr@wildberries.ru'
  },
  {
    id: 7,
    name: 'Avito',
    nameEn: 'Avito',
    logo: 'А',
    industry: 'it',
    offers: ['office_tour', 'lectures', 'internships'],
    offerDetails: {
      office_tour: {
        title: 'Экскурсии в офис',
        titleEn: 'Office Tours',
        description: 'Экскурсии в офис Avito в Москве. Знакомство с процессами разработки, дизайна, аналитики.',
        descriptionEn: 'Tours of Avito office in Moscow. Introduction to development, design, and analytics processes.',
        conditions: ['Для студентов IT-специальностей', 'Группы до 20 человек'],
        conditionsEn: ['For IT students', 'Groups up to 20 people']
      },
      lectures: {
        title: 'Лекции и мастер-классы',
        titleEn: 'Lectures and Workshops',
        description: 'Цикл лекций «Avito Tech»: современные подходы к разработке высоконагруженных систем, мобильная разработка.',
        descriptionEn: 'Avito Tech lecture series: modern approaches to high-load system development, mobile development.',
        conditions: ['Бесплатно', 'Онлайн', 'Запись лекций'],
        conditionsEn: ['Free', 'Online', 'Lecture recordings']
      },
      internships: {
        title: 'Стажировки для студентов',
        titleEn: 'Internships for Students',
        description: 'Стажировки в командах backend, frontend, iOS, Android, Data Science.',
        descriptionEn: 'Internships in backend, frontend, iOS, Android, Data Science teams.',
        conditions: ['Оплачиваемая стажировка', 'Наставничество', 'Гибкий график'],
        conditionsEn: ['Paid internship', 'Mentorship', 'Flexible schedule']
      }
    },
    description: 'Avito приглашает студентов на экскурсии, лекции и оплачиваемые стажировки. Узнайте, как работает один из самых популярных сервисов России.',
    descriptionEn: 'Avito invites students to tours, lectures, and paid internships. Learn how one of Russia\'s most popular services works.',
    location: 'Москва',
    locationEn: 'Moscow',
    contact: 'career@avito.ru'
  },
  {
    id: 8,
    name: 'МТС',
    nameEn: 'MTS',
    logo: 'М',
    industry: 'it',
    offers: ['lectures', 'internships', 'projects'],
    offerDetails: {
      lectures: {
        title: 'Лекции и мастер-классы',
        titleEn: 'Lectures and Workshops',
        description: 'МТС Academy: курсы по Big Data, IoT, 5G, кибербезопасности.',
        descriptionEn: 'MTS Academy: courses on Big Data, IoT, 5G, cybersecurity.',
        conditions: ['Бесплатно', 'Онлайн', 'Сертификаты'],
        conditionsEn: ['Free', 'Online', 'Certificates']
      },
      internships: {
        title: 'Стажировки для студентов',
        titleEn: 'Internships for Students',
        description: 'Стажировки в МТС Digital, МТС AI, МТС IoT.',
        descriptionEn: 'Internships at MTS Digital, MTS AI, MTS IoT.',
        conditions: ['Оплачиваемая стажировка', 'Проектная работа', 'Возможность трудоустройства'],
        conditionsEn: ['Paid internship', 'Project work', 'Employment opportunity']
      },
      projects: {
        title: 'Совместные проекты / хакатоны',
        titleEn: 'Joint Projects / Hackathons',
        description: 'Хакатоны по цифровизации, конкурсы студенческих разработок.',
        descriptionEn: 'Digitalization hackathons, student development competitions.',
        conditions: ['Призы', 'Менторская поддержка', 'Приглашение на стажировку'],
        conditionsEn: ['Prizes', 'Mentorship support', 'Internship invitation']
      }
    },
    description: 'МТС развивает образовательные программы для студентов, проводит стажировки и хакатоны по современным технологиям.',
    descriptionEn: 'MTS develops educational programs for students, conducts internships and hackathons on modern technologies.',
    location: 'Москва, Санкт-Петербург, Екатеринбург',
    locationEn: 'Moscow, Saint Petersburg, Yekaterinburg',
    contact: 'education@mts.ru'
  }
];

let currentLanguage = 'ru';
let isLoggedIn = false;
let currentUser = null;

let filters = {
  officeTour: false,
  lectures: false,
  internships: false,
  mentorship: false,
  projects: false,
  industryIt: false,
  industryFinance: false,
  industryEcom: false,
  industryEducation: false
};

function t(ru, en) {
    return currentLanguage === 'ru' ? ru : en;
}

function getPartnerName(partner) {
    return currentLanguage === 'ru' ? partner.name : partner.nameEn;
}

function getPartnerDescription(partner) {
    return currentLanguage === 'ru' ? partner.description : partner.descriptionEn;
}

function getPartnerLocation(partner) {
    return currentLanguage === 'ru' ? partner.location : partner.locationEn;
}

function getOfferTitle(offerType, partner) {
    const details = partner.offerDetails[offerType];
    if (!details) return offerType;
    return currentLanguage === 'ru' ? details.title : details.titleEn;
}

function getOfferDescription(offerType, partner) {
    const details = partner.offerDetails[offerType];
    if (!details) return '';
    return currentLanguage === 'ru' ? details.description : details.descriptionEn;
}

function getOfferConditions(offerType, partner) {
    const details = partner.offerDetails[offerType];
    if (!details) return [];
    return currentLanguage === 'ru' ? details.conditions : details.conditionsEn;
}

function getIndustryName(industry) {
    const names = {
        ru: { it: 'IT / Технологии', finance: 'Финансы', ecom: 'E-commerce / Retail', education: 'Образование' },
        en: { it: 'IT / Technology', finance: 'Finance', ecom: 'E-commerce / Retail', education: 'Education' }
    };
    return names[currentLanguage][industry] || industry;
}

function getOfferTypeLabel(offerType) {
    const labels = {
        ru: {
            office_tour: 'Экскурсии',
            lectures: 'Лекции',
            internships: 'Стажировки',
            mentorship: 'Менторство',
            projects: 'Хакатоны'
        },
        en: {
            office_tour: 'Tours',
            lectures: 'Lectures',
            internships: 'Internships',
            mentorship: 'Mentorship',
            projects: 'Hackathons'
        }
    };
    return labels[currentLanguage][offerType] || offerType;
}

const offerIcons = {
    office_tour: '🏢',
    lectures: '📚',
    internships: '💼',
    mentorship: '👥',
    projects: '🚀'
};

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
}

function handleLogin() {
    const email = document.getElementById('loginEmail')?.value;
    const phone = document.getElementById('loginPhone')?.value;
    const password = document.getElementById('loginPassword')?.value;
    
    if ((!email && !phone) || !password) {
        alert(t('Пожалуйста, заполните все поля', 'Please fill in all fields'));
        return;
    }
    
    currentUser = {
        name: 'Пользователь',
        nameEn: 'User',
        email: email || 'user@example.com'
    };
    isLoggedIn = true;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    updateAvatarForLoggedIn();
    alert(t('Вход выполнен успешно!', 'Login successful!'));
    closeModal('loginModal');
}

function handleGoogleLogin() {
    currentUser = {
        name: 'Google User',
        nameEn: 'Google User',
        email: 'google.user@example.com'
    };
    isLoggedIn = true;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    updateAvatarForLoggedIn();
    alert(t('Вход через Google', 'Google login'));
    closeModal('loginModal');
}

function handleGithubLogin() {
    currentUser = {
        name: 'GitHub User',
        nameEn: 'GitHub User',
        email: 'github.user@example.com'
    };
    isLoggedIn = true;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    updateAvatarForLoggedIn();
    alert(t('Вход через GitHub', 'GitHub login'));
    closeModal('loginModal');
}

function handleLogout() {
    isLoggedIn = false;
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateAvatarForGuest();
    alert(t('Вы вышли из аккаунта', 'You have been logged out'));
}

function updateAvatarForLoggedIn() {
    const avatar = document.getElementById('userAvatar');
    if (avatar) {
        avatar.classList.remove('guest');
        avatar.innerHTML = '';
        avatar.style.background = 'var(--accent-gradient)';
        avatar.style.fontSize = '18px';
        avatar.style.fontWeight = '600';
        avatar.style.color = 'white';
        const initial = currentLanguage === 'ru' ? (currentUser?.name?.charAt(0) || 'U') : (currentUser?.nameEn?.charAt(0) || 'U');
        avatar.textContent = initial;
    }
}

function updateAvatarForGuest() {
    const avatar = document.getElementById('userAvatar');
    if (avatar) {
        avatar.classList.add('guest');
        avatar.innerHTML = '<i data-lucide="user" class="avatar-icon"></i>';
        avatar.style.background = '';
        avatar.style.fontSize = '';
        avatar.style.fontWeight = '';
        avatar.style.color = '';
        if (window.lucide) lucide.createIcons();
    }
}

function applyFiltersToData(data) {
    return data.filter(partner => {
        let offerMatch = true;
        if (filters.officeTour && !partner.offers.includes('office_tour')) offerMatch = false;
        if (filters.lectures && !partner.offers.includes('lectures')) offerMatch = false;
        if (filters.internships && !partner.offers.includes('internships')) offerMatch = false;
        if (filters.mentorship && !partner.offers.includes('mentorship')) offerMatch = false;
        if (filters.projects && !partner.offers.includes('projects')) offerMatch = false;
        if (!offerMatch) return false;

        let industryMatch = true;
        if (filters.industryIt && partner.industry !== 'it') industryMatch = false;
        if (filters.industryFinance && partner.industry !== 'finance') industryMatch = false;
        if (filters.industryEcom && partner.industry !== 'ecom') industryMatch = false;
        if (filters.industryEducation && partner.industry !== 'education') industryMatch = false;
        if (!industryMatch) return false;

        return true;
    });
}

function renderPartners() {
    const grid = document.getElementById('companiesGrid');
    if (!grid) return;
    
    const filtered = applyFiltersToData(partners);
    const resultsCount = document.getElementById('resultsCount');
    if (resultsCount) {
        resultsCount.textContent = filtered.length + ' ' + t('результатов', 'results');
    }

    if (filtered.length === 0) {
        grid.innerHTML = `<div class="no-results">${t('Ничего не найдено', 'Nothing found')}</div>`;
        return;
    }

    grid.innerHTML = filtered.map(partner => {
        const offerTags = partner.offers.map(offer => 
            `<span class="offer-tag">${offerIcons[offer]} ${getOfferTypeLabel(offer)}</span>`
        ).join('');

        return `
            <div class="company-card" data-id="${partner.id}">
                <div class="company-logo">${partner.logo}</div>
                <div class="company-info">
                    <h3>${getPartnerName(partner)}</h3>
                    <div class="industry">${getIndustryName(partner.industry)}</div>
                    <div class="offer-tags">${offerTags}</div>
                    <div class="company-description">${getPartnerDescription(partner)}</div>
                </div>
            </div>
        `;
    }).join('');

    document.querySelectorAll('.company-card').forEach(card => {
        card.addEventListener('click', () => {
            const id = parseInt(card.getAttribute('data-id'));
            openPartnerModal(id);
        });
    });
    
    if (window.lucide) lucide.createIcons();
}

function openPartnerModal(partnerId) {
    const partner = partners.find(p => p.id === partnerId);
    if (!partner) return;
    showPartnerModal(partner);
}

function showPartnerModal(partner) {
    const modalTitle = document.getElementById('modalCompanyName');
    if (modalTitle) modalTitle.textContent = getPartnerName(partner);

    const offerDetailsHtml = partner.offers.map(offer => {
        const title = getOfferTitle(offer, partner);
        const description = getOfferDescription(offer, partner);
        const conditions = getOfferConditions(offer, partner);
        
        return `
            <div class="detail-section">
                <h3><i data-lucide="tag"></i> ${title}</h3>
                <p>${description}</p>
                <ul>
                    ${conditions.map(cond => `<li><i data-lucide="check-circle"></i> ${cond}</li>`).join('')}
                </ul>
            </div>
        `;
    }).join('');

    const modalContent = `
        <div class="detail-section">
            <h3><i data-lucide="building-2"></i> ${t('О компании', 'About the Company')}</h3>
            <p>${getPartnerDescription(partner)}</p>
        </div>
        <div class="detail-section">
            <h3><i data-lucide="map-pin"></i> ${t('Города присутствия', 'Locations')}</h3>
            <p>${getPartnerLocation(partner)}</p>
        </div>
        ${offerDetailsHtml}
        <div class="detail-section">
            <h3><i data-lucide="mail"></i> ${t('Контакт для вузов', 'Contact for Universities')}</h3>
            <p><a href="mailto:${partner.contact}" style="color: var(--accent-primary);">${partner.contact}</a></p>
        </div>
    `;

    const modalBody = document.getElementById('modalContent');
    if (modalBody) modalBody.innerHTML = modalContent;
    
    if (window.lucide) lucide.createIcons();
    openModal('partnershipModal');
}

function getOfferFormData() {
    const name = document.getElementById('offerName')?.value.trim() || '';
    const nameEn = name; // Для простоты используем то же название
    const logo = document.getElementById('offerLogo')?.value.trim() || name.charAt(0).toUpperCase();
    const industry = document.getElementById('offerIndustry')?.value || 'it';
    const description = document.getElementById('offerDesc')?.value.trim() || '';
    const descriptionEn = description;
    const location = document.getElementById('offerLocation')?.value.trim() || t('Не указано', 'Not specified');
    const locationEn = location;
    const contact = document.getElementById('offerContact')?.value.trim() || t('не указан', 'not specified');
    const details = document.getElementById('offerDetails')?.value.trim() || '';

    const selectedOffers = Array.from(document.querySelectorAll('#offerForm input[type="checkbox"]:checked'))
        .map(cb => cb.value);

    if (selectedOffers.length === 0) {
        selectedOffers.push('lectures');
    }

    const offerDetailsObj = {};
    selectedOffers.forEach(offer => {
        offerDetailsObj[offer] = {
            title: getOfferTitleStatic(offer),
            titleEn: getOfferTitleStaticEn(offer),
            description: details || t('Детали уточняйте по контакту.', 'Contact for details.'),
            descriptionEn: details || 'Contact for details.',
            conditions: [t('Уточняйте по контакту', 'Contact for details')],
            conditionsEn: ['Contact for details']
        };
    });

    return {
        id: Date.now(),
        name: name,
        nameEn: nameEn,
        logo: logo,
        industry: industry,
        offers: selectedOffers,
        offerDetails: offerDetailsObj,
        description: description,
        descriptionEn: descriptionEn,
        location: location,
        locationEn: locationEn,
        contact: contact
    };
}

function getOfferTitleStatic(offerType) {
    const titles = {
        office_tour: 'Экскурсии в офис',
        lectures: 'Лекции и мастер-классы',
        internships: 'Стажировки для студентов',
        mentorship: 'Менторство / карьерные консультации',
        projects: 'Совместные проекты / хакатоны'
    };
    return titles[offerType] || offerType;
}

function getOfferTitleStaticEn(offerType) {
    const titles = {
        office_tour: 'Office Tours',
        lectures: 'Lectures and Workshops',
        internships: 'Internships for Students',
        mentorship: 'Mentorship / Career Consultations',
        projects: 'Joint Projects / Hackathons'
    };
    return titles[offerType] || offerType;
}

function updateAllTexts() {
    const navHome = document.getElementById('navHome');
    if (navHome) navHome.textContent = t('На главную', 'Home');
    
    const navAbout = document.getElementById('navAbout');
    if (navAbout) navAbout.textContent = t('О платформе', 'About');
    
    const chatButtonSpan = document.querySelector('#chatButton span');
    if (chatButtonSpan) chatButtonSpan.textContent = t('Чат соискателей', 'Chat');
    
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) loginBtn.textContent = t('Войти', 'Login');
    
    const loginTitle = document.getElementById('loginTitle');
    if (loginTitle) loginTitle.textContent = t('Вход в аккаунт', 'Login');
    
    const loginSubtitle = document.getElementById('loginSubtitle');
    if (loginSubtitle) loginSubtitle.textContent = t('Войдите, чтобы продолжить', 'Login to continue');
    
    const loginEmailTab = document.getElementById('loginEmailTab');
    if (loginEmailTab) loginEmailTab.textContent = t('Почта', 'Email');
    
    const loginPhoneTab = document.getElementById('loginPhoneTab');
    if (loginPhoneTab) loginPhoneTab.textContent = t('Телефон', 'Phone');
    
    const rememberText = document.querySelector('#rememberMe + span');
    if (rememberText) rememberText.textContent = t('Запомнить меня', 'Remember me');
    
    const forgotLink = document.querySelector('.forgot-link');
    if (forgotLink) forgotLink.textContent = t('Забыли пароль?', 'Forgot password?');
    
    const submitBtn = document.querySelector('#loginModal .submit-btn');
    if (submitBtn) submitBtn.textContent = t('Войти', 'Login');
    
    const orText = document.querySelector('#loginModal .form-divider span');
    if (orText) orText.textContent = t('или', 'or');
    
    const filtersTitle = document.querySelector('.filters-sidebar h3');
    if (filtersTitle) filtersTitle.textContent = t('Фильтры', 'Filters');
    
    const offerTypeTitle = document.querySelectorAll('.filter-section h4')[0];
    if (offerTypeTitle) offerTypeTitle.textContent = t('Тип предложения', 'Offer Type');
    
    const industryTitle = document.querySelectorAll('.filter-section h4')[1];
    if (industryTitle) industryTitle.textContent = t('Отрасль', 'Industry');
    
    const filterLabels = {
        officeTour: t('Экскурсии в офис', 'Office Tours'),
        lectures: t('Лекции / мастер-классы', 'Lectures / Workshops'),
        internships: t('Стажировки для студентов', 'Internships for Students'),
        mentorship: t('Менторство / карьерные консультации', 'Mentorship / Career Consultations'),
        projects: t('Совместные проекты / хакатоны', 'Joint Projects / Hackathons'),
        industryIt: t('IT / Технологии', 'IT / Technology'),
        industryFinance: t('Финансы', 'Finance'),
        industryEcom: t('E-commerce / Retail', 'E-commerce / Retail'),
        industryEducation: t('Образование', 'Education')
    };
    
    const filterOfficeTourSpan = document.querySelector('label[for="filterOfficeTour"] span');
    if (filterOfficeTourSpan) filterOfficeTourSpan.textContent = filterLabels.officeTour;
    
    const filterLecturesSpan = document.querySelector('label[for="filterLectures"] span');
    if (filterLecturesSpan) filterLecturesSpan.textContent = filterLabels.lectures;
    
    const filterInternshipsSpan = document.querySelector('label[for="filterInternships"] span');
    if (filterInternshipsSpan) filterInternshipsSpan.textContent = filterLabels.internships;
    
    const filterMentorshipSpan = document.querySelector('label[for="filterMentorship"] span');
    if (filterMentorshipSpan) filterMentorshipSpan.textContent = filterLabels.mentorship;
    
    const filterProjectsSpan = document.querySelector('label[for="filterProjects"] span');
    if (filterProjectsSpan) filterProjectsSpan.textContent = filterLabels.projects;
    
    const filterItSpan = document.querySelector('label[for="filterIt"] span');
    if (filterItSpan) filterItSpan.textContent = filterLabels.industryIt;
    
    const filterFinanceSpan = document.querySelector('label[for="filterFinance"] span');
    if (filterFinanceSpan) filterFinanceSpan.textContent = filterLabels.industryFinance;
    
    const filterEcomSpan = document.querySelector('label[for="filterEcom"] span');
    if (filterEcomSpan) filterEcomSpan.textContent = filterLabels.industryEcom;
    
    const filterEducationSpan = document.querySelector('label[for="filterEducation"] span');
    if (filterEducationSpan) filterEducationSpan.textContent = filterLabels.industryEducation;
    
    const clearFiltersBtn = document.getElementById('clearFilters');
    if (clearFiltersBtn) clearFiltersBtn.textContent = t('Сбросить фильтры', 'Clear Filters');
    
    const createOfferBtn = document.getElementById('createOfferBtn');
    if (createOfferBtn) {
        const btnSpan = createOfferBtn.querySelector('span');
        if (btnSpan) btnSpan.textContent = t('Создать предложение', 'Create Offer');
    }
    
    const panelHeader = document.querySelector('.panel-header h3');
    if (panelHeader) panelHeader.textContent = t('Партнёры и предложения', 'Partners & Offers');
    
    const createModalTitle = document.querySelector('#createOfferModal .modal-header h2');
    if (createModalTitle) createModalTitle.textContent = t('Новое партнёрское предложение', 'New Partnership Offer');
    
    const createModalSubtitle = document.querySelector('#createOfferModal .modal-header p');
    if (createModalSubtitle) createModalSubtitle.textContent = t('Заполните информацию о вашей инициативе', 'Fill in information about your initiative');
    
    const offerNameLabel = document.querySelector('#offerForm .form-group:first-child .form-label');
    if (offerNameLabel) offerNameLabel.textContent = t('Название компании *', 'Company Name *');
    
    const offerLogoLabel = document.querySelector('#offerForm .form-group:nth-child(2) .form-label');
    if (offerLogoLabel) offerLogoLabel.textContent = t('Логотип (буква или эмодзи)', 'Logo (letter or emoji)');
    
    const offerIndustryLabel = document.querySelector('#offerForm .form-group:nth-child(3) .form-label');
    if (offerIndustryLabel) offerIndustryLabel.textContent = t('Отрасль', 'Industry');
    
    const offerTypesLabel = document.querySelector('#offerForm .form-group:nth-child(4) .form-label');
    if (offerTypesLabel) offerTypesLabel.textContent = t('Типы предложений (можно выбрать несколько)', 'Offer Types (select multiple)');
    
    const offerDescLabel = document.querySelector('#offerForm .form-group:nth-child(5) .form-label');
    if (offerDescLabel) offerDescLabel.textContent = t('Краткое описание компании *', 'Company Description *');
    
    const offerLocationLabel = document.querySelector('#offerForm .form-group:nth-child(6) .form-label');
    if (offerLocationLabel) offerLocationLabel.textContent = t('Города присутствия', 'Locations');
    
    const offerContactLabel = document.querySelector('#offerForm .form-group:nth-child(7) .form-label');
    if (offerContactLabel) offerContactLabel.textContent = t('Контактный email', 'Contact Email');
    
    const offerDetailsLabel = document.querySelector('#offerForm .form-group:nth-child(8) .form-label');
    if (offerDetailsLabel) offerDetailsLabel.textContent = t('Подробные условия (для всех выбранных типов)', 'Detailed Conditions (for all selected types)');
    
    const previewBtn = document.getElementById('previewOfferBtn');
    if (previewBtn) previewBtn.textContent = t('Предпросмотр', 'Preview');
    
    const publishBtn = document.getElementById('publishOfferBtn');
    if (publishBtn) publishBtn.textContent = t('Опубликовать', 'Publish');
    
    const footerDescription = document.querySelector('.footer-brand p');
    if (footerDescription) {
        footerDescription.textContent = t(
            'Карьерная платформа для студентов и выпускников в сфере IT.',
            'Career platform for students and graduates in IT.'
        );
    }
    
    const footerCandidates = document.querySelectorAll('.footer-column h4')[0];
    if (footerCandidates) footerCandidates.textContent = t('Соискателям', 'Candidates');
    
    const footerVacancies = document.getElementById('footerVacancies');
    if (footerVacancies) footerVacancies.textContent = t('Вакансии', 'Vacancies');
    
    const footerInternships = document.getElementById('footerInternships');
    if (footerInternships) footerInternships.textContent = t('Стажировки', 'Internships');
    
    const footerMentorship = document.getElementById('footerMentorship');
    if (footerMentorship) footerMentorship.textContent = t('Менторство', 'Mentorship');
    
    const footerEmployers = document.querySelectorAll('.footer-column h4')[1];
    if (footerEmployers) footerEmployers.textContent = t('Работодателям', 'Employers');
    
    const footerPostJob = document.getElementById('footerPostJob');
    if (footerPostJob) footerPostJob.textContent = t('Разместить вакансию', 'Post a Job');
    
    const footerSearch = document.getElementById('footerSearch');
    if (footerSearch) footerSearch.textContent = t('Поиск кандидатов', 'Search Candidates');
    
    const footerUniversities = document.querySelectorAll('.footer-column h4')[2];
    if (footerUniversities) footerUniversities.textContent = t('Вузам', 'Universities');
    
    const footerPartnership = document.getElementById('footerPartnership');
    if (footerPartnership) footerPartnership.textContent = t('Партнёрство', 'Partnership');
    
    const footerStatistics = document.getElementById('footerStatistics');
    if (footerStatistics) footerStatistics.textContent = t('Статистика', 'Statistics');
    
    const footerSupport = document.querySelectorAll('.footer-column h4')[3];
    if (footerSupport) footerSupport.textContent = t('Поддержка', 'Support');
    
    const footerHelp = document.getElementById('footerHelp');
    if (footerHelp) footerHelp.textContent = t('Справочный центр', 'Help Center');
    
    const footerFAQ = document.getElementById('footerFAQ');
    if (footerFAQ) footerFAQ.textContent = t('FAQ', 'FAQ');
    
    const footerCopyright = document.querySelector('.footer-bottom p');
    if (footerCopyright) footerCopyright.textContent = t('© 2026 Трамплин. Все права защищены.', '© 2026 Tramplin. All rights reserved.');
    
    if (isLoggedIn && currentUser) {
        updateAvatarForLoggedIn();
    } else {
        updateAvatarForGuest();
    }
    
    const industrySelect = document.getElementById('offerIndustry');
    if (industrySelect) {
        const options = industrySelect.options;
        const industryNames = {
            ru: { it: 'IT / Технологии', finance: 'Финансы', ecom: 'E-commerce / Retail', education: 'Образование' },
            en: { it: 'IT / Technology', finance: 'Finance', ecom: 'E-commerce / Retail', education: 'Education' }
        };
        for (let i = 0; i < options.length; i++) {
            const value = options[i].value;
            options[i].text = industryNames[currentLanguage][value] || value;
        }
    }
    
    const offerTypeLabels = {
        ru: {
            office_tour: 'Экскурсии',
            lectures: 'Лекции',
            internships: 'Стажировки',
            mentorship: 'Менторство',
            projects: 'Хакатоны'
        },
        en: {
            office_tour: 'Office Tours',
            lectures: 'Lectures',
            internships: 'Internships',
            mentorship: 'Mentorship',
            projects: 'Hackathons'
        }
    };
    
    const offerCheckboxes = document.querySelectorAll('#offerForm .filter-checkbox label');
    const checkboxValues = ['office_tour', 'lectures', 'internships', 'mentorship', 'projects'];
    offerCheckboxes.forEach((checkbox, index) => {
        if (checkboxValues[index]) {
            const span = checkbox.querySelector('span') || checkbox;
            span.textContent = offerTypeLabels[currentLanguage][checkboxValues[index]];
        }
    });
}

function setLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    
    const langRu = document.getElementById('langRu');
    const langEn = document.getElementById('langEn');
    if (langRu && langEn) {
        if (lang === 'ru') {
            langRu.classList.add('active');
            langEn.classList.remove('active');
        } else {
            langRu.classList.remove('active');
            langEn.classList.add('active');
        }
    }
    
    updateAllTexts();
    renderPartners();
}

function init() {
    const savedLang = localStorage.getItem('language');
    if (savedLang) {
        currentLanguage = savedLang;
    }
    
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        try {
            currentUser = JSON.parse(savedUser);
            isLoggedIn = true;
            updateAvatarForLoggedIn();
        } catch (e) {
            console.error('Error parsing user data:', e);
        }
    } else {
        updateAvatarForGuest();
    }
    
    setLanguage(currentLanguage);
    
    setupEventListeners();
    
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal(this.id);
            }
        });
    });
}

function setupEventListeners() {
    const langRu = document.getElementById('langRu');
    const langEn = document.getElementById('langEn');
    if (langRu) langRu.addEventListener('click', () => setLanguage('ru'));
    if (langEn) langEn.addEventListener('click', () => setLanguage('en'));
    
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) loginBtn.addEventListener('click', () => openModal('loginModal'));
    
    const chatButton = document.getElementById('chatButton');
    if (chatButton) {
        chatButton.addEventListener('click', () => {
            alert(t('Чат соискателей скоро будет доступен!', 'Job seeker chat will be available soon!'));
        });
    }
    
    const avatar = document.getElementById('userAvatar');
    const dropdown = document.getElementById('userDropdown');
    if (avatar && dropdown) {
        avatar.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdown.classList.toggle('active');
        });
        
        document.addEventListener('click', () => dropdown.classList.remove('active'));
        dropdown.addEventListener('click', e => e.stopPropagation());
    }
    
    const profileMenuItem = document.getElementById('profileMenuItem');
    if (profileMenuItem) {
        profileMenuItem.addEventListener('click', () => {
            alert(t('Страница профиля в разработке', 'Profile page is under development'));
            dropdown?.classList.remove('active');
        });
    }
    
    const settingsMenuItem = document.getElementById('settingsMenuItem');
    if (settingsMenuItem) {
        settingsMenuItem.addEventListener('click', () => {
            alert(t('Настройки в разработке', 'Settings are under development'));
            dropdown?.classList.remove('active');
        });
    }
    
    const logoutMenuItem = document.getElementById('logoutMenuItem');
    if (logoutMenuItem) {
        logoutMenuItem.addEventListener('click', () => {
            handleLogout();
            dropdown?.classList.remove('active');
        });
    }
    
    const filterOfficeTour = document.getElementById('filterOfficeTour');
    if (filterOfficeTour) filterOfficeTour.addEventListener('change', e => { filters.officeTour = e.target.checked; renderPartners(); });
    
    const filterLectures = document.getElementById('filterLectures');
    if (filterLectures) filterLectures.addEventListener('change', e => { filters.lectures = e.target.checked; renderPartners(); });
    
    const filterInternships = document.getElementById('filterInternships');
    if (filterInternships) filterInternships.addEventListener('change', e => { filters.internships = e.target.checked; renderPartners(); });
    
    const filterMentorship = document.getElementById('filterMentorship');
    if (filterMentorship) filterMentorship.addEventListener('change', e => { filters.mentorship = e.target.checked; renderPartners(); });
    
    const filterProjects = document.getElementById('filterProjects');
    if (filterProjects) filterProjects.addEventListener('change', e => { filters.projects = e.target.checked; renderPartners(); });
    
    const filterIt = document.getElementById('filterIt');
    if (filterIt) filterIt.addEventListener('change', e => { filters.industryIt = e.target.checked; renderPartners(); });
    
    const filterFinance = document.getElementById('filterFinance');
    if (filterFinance) filterFinance.addEventListener('change', e => { filters.industryFinance = e.target.checked; renderPartners(); });
    
    const filterEcom = document.getElementById('filterEcom');
    if (filterEcom) filterEcom.addEventListener('change', e => { filters.industryEcom = e.target.checked; renderPartners(); });
    
    const filterEducation = document.getElementById('filterEducation');
    if (filterEducation) filterEducation.addEventListener('change', e => { filters.industryEducation = e.target.checked; renderPartners(); });
    
    const clearFilters = document.getElementById('clearFilters');
    if (clearFilters) {
        clearFilters.addEventListener('click', () => {
            document.querySelectorAll('.filter-checkbox input[type="checkbox"]').forEach(cb => cb.checked = false);
            filters = {
                officeTour: false,
                lectures: false,
                internships: false,
                mentorship: false,
                projects: false,
                industryIt: false,
                industryFinance: false,
                industryEcom: false,
                industryEducation: false
            };
            renderPartners();
        });
    }
    
    const createOfferBtn = document.getElementById('createOfferBtn');
    if (createOfferBtn) {
        createOfferBtn.addEventListener('click', () => {
            document.getElementById('offerForm')?.reset();
            openModal('createOfferModal');
        });
    }
    
    const previewOfferBtn = document.getElementById('previewOfferBtn');
    if (previewOfferBtn) {
        previewOfferBtn.addEventListener('click', () => {
            const newPartner = getOfferFormData();
            if (!newPartner.name) {
                alert(t('Пожалуйста, укажите название компании', 'Please enter company name'));
                return;
            }
            if (!newPartner.description) {
                alert(t('Пожалуйста, укажите описание компании', 'Please enter company description'));
                return;
            }
            showPartnerModal(newPartner);
        });
    }
    
    const publishOfferBtn = document.getElementById('publishOfferBtn');
    if (publishOfferBtn) {
        publishOfferBtn.addEventListener('click', () => {
            const newPartner = getOfferFormData();
            if (!newPartner.name) {
                alert(t('Пожалуйста, укажите название компании', 'Please enter company name'));
                return;
            }
            if (!newPartner.description) {
                alert(t('Пожалуйста, укажите описание компании', 'Please enter company description'));
                return;
            }
            partners.push(newPartner);
            renderPartners();
            closeModal('createOfferModal');
            alert(t('Предложение успешно добавлено!', 'Offer successfully added!'));
        });
    }
    
    document.querySelectorAll('.modal-close').forEach(closeBtn => {
        closeBtn.addEventListener('click', () => {
            const modal = closeBtn.closest('.modal-overlay');
            if (modal) closeModal(modal.id);
        });
    });
}

window.openModal = openModal;
window.closeModal = closeModal;
window.switchLoginTab = switchLoginTab;
window.handleLogin = handleLogin;
window.handleGoogleLogin = handleGoogleLogin;
window.handleGithubLogin = handleGithubLogin;

document.addEventListener('DOMContentLoaded', init);