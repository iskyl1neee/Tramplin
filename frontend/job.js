const opportunities = [
  {
    id: 1,
    type: 'vacancy',
    title: { ru: 'Senior Frontend Developer', en: 'Senior Frontend Developer' },
    company: { ru: 'ООО «Трамплин Технологии»', en: 'Tramplin Technologies LLC' },
    location: 'Москва',
    locationType: 'remote',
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
    },
    coords: [55.751244, 37.618423],
    experience: 'senior'
  },
  {
    id: 2,
    type: 'vacancy',
    title: { ru: 'Backend Developer (Python)', en: 'Backend Developer (Python)' },
    company: { ru: 'ООО «Трамплин Технологии»', en: 'Tramplin Technologies LLC' },
    location: 'Москва',
    locationType: 'remote',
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
    },
    coords: [55.751244, 37.618423],
    experience: 'middle'
  },
  {
    id: 3,
    type: 'vacancy',
    title: { ru: 'iOS Developer', en: 'iOS Developer' },
    company: { ru: 'Трамплин Мобайл', en: 'Tramplin Mobile' },
    location: 'Москва',
    locationType: 'remote',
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
    },
    coords: [55.751244, 37.618423],
    experience: 'middle'
  },
  {
    id: 4,
    type: 'vacancy',
    title: { ru: 'QA Engineer', en: 'QA Engineer' },
    company: { ru: 'Трамплин Технологии', en: 'Tramplin Technologies' },
    location: 'Москва',
    locationType: 'office',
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
    },
    coords: [55.751244, 37.618423],
    experience: 'junior'
  },
  {
    id: 5,
    type: 'vacancy',
    title: { ru: 'Product Manager', en: 'Product Manager' },
    company: { ru: 'Трамплин', en: 'Tramplin' },
    location: 'Москва',
    locationType: 'office',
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
    },
    coords: [55.751244, 37.618423],
    experience: 'senior'
  },

  {
    id: 6,
    type: 'internship',
    title: { ru: 'Backend Intern (Python)', en: 'Backend Intern (Python)' },
    company: { ru: 'VK', en: 'VK' },
    location: 'Санкт-Петербург',
    locationType: 'office',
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
    },
    coords: [59.934280, 30.335099],
    experience: 'noexp'
  },
  {
    id: 7,
    type: 'internship',
    title: { ru: 'Frontend Intern (React)', en: 'Frontend Intern (React)' },
    company: { ru: 'Тинькофф', en: 'Tinkoff' },
    location: 'Москва',
    locationType: 'hybrid',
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
    },
    coords: [55.755819, 37.617644],
    experience: 'noexp'
  },
  {
    id: 8,
    type: 'internship',
    title: { ru: 'Machine Learning Intern', en: 'Machine Learning Intern' },
    company: { ru: 'Яндекс', en: 'Yandex' },
    location: 'Москва',
    locationType: 'office',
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
    },
    coords: [55.751244, 37.618423],
    experience: 'junior'
  },
  {
    id: 9,
    type: 'internship',
    title: { ru: 'Android Intern (Kotlin)', en: 'Android Intern (Kotlin)' },
    company: { ru: 'Avito', en: 'Avito' },
    location: 'Москва',
    locationType: 'hybrid',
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
    },
    coords: [55.796127, 37.537415],
    experience: 'noexp'
  },
  {
    id: 10,
    type: 'internship',
    title: { ru: 'QA Intern', en: 'QA Intern' },
    company: { ru: 'Ozon', en: 'Ozon' },
    location: 'Москва',
    locationType: 'remote',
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
    },
    coords: null,
    experience: 'noexp'
  },

  {
    id: 11,
    type: 'mentorship',
    title: { ru: 'Программа менторства для Data Scientists', en: 'Mentorship Program for Data Scientists' },
    company: { ru: 'Тинькофф', en: 'Tinkoff' },
    location: 'Удалённо',
    locationType: 'remote',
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
    },
    coords: null,
    experience: 'junior'
  },
  {
    id: 12,
    type: 'mentorship',
    title: { ru: 'Менторство для Frontend-разработчиков', en: 'Mentorship for Frontend Developers' },
    company: { ru: 'Яндекс', en: 'Yandex' },
    location: 'Удалённо',
    locationType: 'remote',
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
    },
    coords: null,
    experience: 'middle'
  },
  {
    id: 13,
    type: 'mentorship',
    title: { ru: 'Наставничество для iOS-разработчиков', en: 'Mentorship for iOS Developers' },
    company: { ru: 'VK', en: 'VK' },
    location: 'Удалённо',
    locationType: 'remote',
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
    },
    coords: null,
    experience: 'junior'
  },
  {
    id: 14,
    type: 'mentorship',
    title: { ru: 'Менторство по Java для Middle разработчиков', en: 'Java Mentorship for Middle Developers' },
    company: { ru: 'SberTech', en: 'SberTech' },
    location: 'Удалённо',
    locationType: 'remote',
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
    },
    coords: null,
    experience: 'middle'
  },
  {
    id: 15,
    type: 'mentorship',
    title: { ru: 'Карьерное менторство для начинающих', en: 'Career Mentorship for Beginners' },
    company: { ru: 'Avito', en: 'Avito' },
    location: 'Удалённо',
    locationType: 'remote',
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
    },
    coords: null,
    experience: 'noexp'
  }
];

function isSignupOpportunity(type) {
  return type === 'mentorship' || type === 'career_event';
}

function getOpportunityTypeMeta(type, language = currentLanguage) {
  const meta = {
    vacancy: { color: '#10B981', icon: '💼', ru: 'Вакансия', en: 'Vacancy' },
    internship: { color: '#F59E0B', icon: '🎓', ru: 'Стажировка', en: 'Internship' },
    mentorship: { color: '#8B5CF6', icon: '👥', ru: 'Менторство', en: 'Mentorship' },
    career_event: { color: '#EF4444', icon: '📅', ru: 'Мероприятие', en: 'Event' },
  };
  const resolved = meta[type] || meta.vacancy;
  return { ...resolved, label: language === 'ru' ? resolved.ru : resolved.en };
}

const CITY_COORDINATES = {
  'москва': [55.751244, 37.618423],
  'санкт-петербург': [59.93428, 30.335099],
  'санкт петербург': [59.93428, 30.335099],
  'петербург': [59.93428, 30.335099],
  'казань': [55.796127, 49.106405],
  'иннополис': [55.75222, 48.744114],
  'новосибирск': [55.030199, 82.92043],
  'екатеринбург': [56.838011, 60.597465],
  'нижний новгород': [56.326887, 44.005986],
  'самара': [53.195878, 50.100202],
  'томск': [56.484645, 84.947649],
  'омск': [54.98848, 73.324236],
  'краснодар': [45.03547, 38.975313],
  'владивосток': [43.115543, 131.885494],
  'удаленно': [55.751244, 37.618423],
  'удалённо': [55.751244, 37.618423],
  'remote': [55.751244, 37.618423],
  'online': [55.751244, 37.618423],
};

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizeLocationKey(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/[.,]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function inferCoordsFromLocation(location) {
  const normalized = normalizeLocationKey(location);
  if (!normalized) return null;

  for (const [city, coords] of Object.entries(CITY_COORDINATES)) {
    if (normalized.includes(city)) {
      return coords.slice();
    }
  }
  return null;
}

function hashString(value) {
  let hash = 0;
  const source = String(value || '');
  for (let index = 0; index < source.length; index += 1) {
    hash = ((hash << 5) - hash) + source.charCodeAt(index);
    hash |= 0;
  }
  return Math.abs(hash);
}

function buildCoordinateGroups(items) {
  const groups = new Map();
  items.forEach((item) => {
    const coords = Array.isArray(item.baseCoords) ? item.baseCoords : item.coords;
    if (!Array.isArray(coords) || coords.length !== 2) return;
    const key = `${Number(coords[0]).toFixed(4)},${Number(coords[1]).toFixed(4)}`;
    const bucket = groups.get(key) || [];
    bucket.push(item.id);
    groups.set(key, bucket);
  });
  return groups;
}

function offsetCoords(baseCoords, index, total, seed) {
  if (!Array.isArray(baseCoords) || baseCoords.length !== 2 || total <= 1) {
    return baseCoords;
  }
  const radius = 0.018 + ((seed % 7) * 0.0025);
  const angle = ((Math.PI * 2) / total) * index + ((seed % 360) * Math.PI / 180);
  const latOffset = Math.sin(angle) * radius;
  const lonOffset = Math.cos(angle) * radius;
  return [
    Number((baseCoords[0] + latOffset).toFixed(6)),
    Number((baseCoords[1] + lonOffset).toFixed(6)),
  ];
}

function resolveMarkerCoords(opportunity, coordinateGroups) {
  const baseCoords = Array.isArray(opportunity.baseCoords) ? opportunity.baseCoords : opportunity.coords;
  if (!Array.isArray(baseCoords) || baseCoords.length !== 2) {
    return [55.751244, 37.618423];
  }
  const key = `${Number(baseCoords[0]).toFixed(4)},${Number(baseCoords[1]).toFixed(4)}`;
  const group = coordinateGroups.get(key) || [];
  const index = Math.max(group.indexOf(opportunity.id), 0);
  return offsetCoords(baseCoords, index, group.length, hashString(`${opportunity.id}-${opportunity.location}`));
}

function normalizeOpportunityFromApi(item) {
  const inferredCoords = inferCoordsFromLocation(item.location || '');
  const baseCoords = Array.isArray(item.coords) && item.coords.length === 2
    ? item.coords
    : (inferredCoords || null);
  return {
    id: item.id,
    ownerId: item.owner_id,
    contactEmail: item.contact_email || '',
    type: item.type || 'vacancy',
    title: { ru: item.title || 'Вакансия', en: item.title || 'Vacancy' },
    company: { ru: item.company || 'Компания', en: item.company || 'Company' },
    location: item.location || '\u0423\u0434\u0430\u043b\u0435\u043d\u043d\u043e',
    locationType: item.locationType || 'remote',
    salary: { ru: item.salary || (item.type === 'career_event' ? '' : '\u041f\u043e \u0434\u043e\u0433\u043e\u0432\u043e\u0440\u0435\u043d\u043d\u043e\u0441\u0442\u0438'), en: item.salary || (item.type === 'career_event' ? '' : 'Negotiable') },
    tags: {
      ru: Array.isArray(item.tags) ? item.tags : [],
      en: Array.isArray(item.tags) ? item.tags : [],
    },
    fullDesc: { ru: item.fullDesc || '', en: item.fullDesc || '' },
    requirements: {
      ru: Array.isArray(item.requirements) ? item.requirements : [],
      en: Array.isArray(item.requirements) ? item.requirements : [],
    },
    conditions: {
      ru: Array.isArray(item.conditions) ? item.conditions : [],
      en: Array.isArray(item.conditions) ? item.conditions : [],
    },
    coords: baseCoords,
    baseCoords,
    coordinatesResolvedFromLocation: !(Array.isArray(item.coords) && item.coords.length === 2) && Boolean(inferredCoords),
    coordinatesFallback: !(Array.isArray(item.coords) && item.coords.length === 2) && !inferredCoords,
    experience: item.experience || 'junior',
    date: {
      ru: formatPublishedDate(item.created_at, 'ru'),
      en: formatPublishedDate(item.created_at, 'en'),
    },
  };
}

function getLocalizedText(value, fallback = '') {
  if (typeof value === 'string') {
    return value || fallback;
  }
  if (value && typeof value === 'object') {
    return value[currentLanguage] || value.ru || value.en || fallback;
  }
  return fallback;
}

function getLocalizedList(value) {
  if (Array.isArray(value)) {
    return value;
  }
  if (value && typeof value === 'object') {
    const localized = value[currentLanguage] || value.ru || value.en;
    return Array.isArray(localized) ? localized : [];
  }
  return [];
}

function upsertOpportunity(opportunity) {
  const index = opportunities.findIndex((item) => item.id === opportunity.id);
  if (index >= 0) {
    opportunities[index] = opportunity;
    return;
  }
  opportunities.unshift(opportunity);
}

async function ensureRequestedOpportunityLoaded() {
  if (!requestedOpportunityId) {
    return;
  }

  const exists = opportunities.some((item) => item.id === requestedOpportunityId);
  if (exists) {
    return;
  }

  try {
    const response = await fetch(`/opportunities/${requestedOpportunityId}`);
    if (!response.ok) {
      return;
    }

    const item = await response.json().catch(() => null);
    if (!item) {
      return;
    }

    upsertOpportunity(normalizeOpportunityFromApi(item));
  } catch {
  }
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
    return language === 'ru' ? '\u041f\u043e \u0434\u043e\u0433\u043e\u0432\u043e\u0440\u0435\u043d\u043d\u043e\u0441\u0442\u0438' : 'Negotiable';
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

function getMapLocationTypeLabel(locationType, language = 'ru') {
  const labels = {
    remote: { ru: 'Удаленно', en: 'Remote' },
    office: { ru: 'Офис', en: 'Office' },
    hybrid: { ru: 'Гибрид', en: 'Hybrid' },
  };
  const resolved = labels[locationType] || labels.remote;
  return language === 'ru' ? resolved.ru : resolved.en;
}

function renderMapBalloonContent(opp) {
  const typeMeta = getOpportunityTypeMeta(opp.type, currentLanguage);
  const title = escapeHtml(getLocalizedText(opp.title, currentLanguage === 'ru' ? 'Возможность' : 'Opportunity'));
  const company = escapeHtml(getLocalizedText(opp.company, currentLanguage === 'ru' ? 'Компания' : 'Company'));
  const salary = escapeHtml(formatSalaryDisplay(getLocalizedText(opp.salary, ''), currentLanguage));
  const location = escapeHtml(opp.location || (currentLanguage === 'ru' ? 'Локация уточняется' : 'Location pending'));
  const formatLabel = escapeHtml(getMapLocationTypeLabel(opp.locationType, currentLanguage));
  const descriptionSource = getLocalizedText(opp.fullDesc, '');
  const description = escapeHtml(String(descriptionSource).slice(0, 150));
  const tags = getLocalizedList(opp.tags);
  const tagMarkup = tags.length
    ? tags.slice(0, 4).map((tag) => (
      `<span style="padding: 5px 10px; border-radius: 999px; background: rgba(15, 23, 42, 0.07); color: #1e293b; font-size: 12px; font-weight: 600;">${escapeHtml(tag)}</span>`
    )).join('')
    : '';
  const detailsLinkLabel = currentLanguage === 'ru' ? 'Открыть карточку' : 'Open details';
  const locationHint = opp.coordinatesResolvedFromLocation
    ? (currentLanguage === 'ru' ? 'Координаты определены по городу' : 'Location estimated by city')
    : '';

  return `
    <div style="width: 320px; color: #0f172a; padding: 4px 2px; font-family: Inter, Segoe UI, Arial, sans-serif;">
      <div style="display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 10px;">
        <div>
          <div style="display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 999px; background: rgba(15, 23, 42, 0.08); color: ${typeMeta.color}; font-size: 12px; font-weight: 700; margin-bottom: 10px;">${typeMeta.icon} ${escapeHtml(typeMeta.label)}</div>
          <div style="font-size: 18px; line-height: 1.25; font-weight: 800; margin-bottom: 4px;">${title}</div>
          <div style="font-size: 14px; color: #475569; font-weight: 600;">${company}</div>
        </div>
        <div style="min-width: 44px; width: 44px; height: 44px; border-radius: 14px; background: linear-gradient(135deg, ${typeMeta.color}, #0f172a); color: #fff; display: flex; align-items: center; justify-content: center; font-size: 20px; font-weight: 800; box-shadow: 0 10px 24px rgba(15, 23, 42, 0.18);">${escapeHtml(company.charAt(0) || typeMeta.icon)}</div>
      </div>
      <div style="display: grid; gap: 8px; margin-bottom: 12px;">
        <div style="display: flex; justify-content: space-between; gap: 12px; font-size: 13px;">
          <span style="color: #64748b;">${currentLanguage === 'ru' ? 'Формат' : 'Format'}</span>
          <span style="text-align: right; color: #0f172a; font-weight: 700;">${formatLabel}</span>
        </div>
        <div style="display: flex; justify-content: space-between; gap: 12px; font-size: 13px;">
          <span style="color: #64748b;">${currentLanguage === 'ru' ? 'Локация' : 'Location'}</span>
          <span style="text-align: right; color: #0f172a; font-weight: 700;">${location}</span>
        </div>
        <div style="display: flex; justify-content: space-between; gap: 12px; font-size: 13px;">
          <span style="color: #64748b;">${currentLanguage === 'ru' ? 'Доход' : 'Salary'}</span>
          <span style="text-align: right; color: #0f172a; font-weight: 700;">${salary}</span>
        </div>
      </div>
      ${description ? `<div style="font-size: 13px; line-height: 1.45; color: #334155; margin-bottom: 12px;">${description}${descriptionSource.length > 150 ? '…' : ''}</div>` : ''}
      ${tagMarkup ? `<div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px;">${tagMarkup}</div>` : ''}
      ${locationHint ? `<div style="font-size: 12px; color: #64748b; margin-bottom: 12px;">${locationHint}</div>` : ''}
      <a href="job.html?type=${encodeURIComponent(opp.type)}&open=${encodeURIComponent(opp.id)}" style="display: inline-flex; align-items: center; justify-content: center; width: 100%; padding: 12px 16px; border-radius: 14px; background: linear-gradient(135deg, ${typeMeta.color}, #1d4ed8); color: #fff; text-decoration: none; font-size: 13px; font-weight: 800; letter-spacing: 0.01em;">${detailsLinkLabel}</a>
    </div>
  `;
}

async function loadLiveOpportunities() {
  try {
    const response = await fetch('/opportunities');
    if (!response.ok) return false;
    const data = await response.json().catch(() => ({}));
    const items = Array.isArray(data.items) ? data.items : [];
    if (!items.length) return false;

    const liveItems = items.map(normalizeOpportunityFromApi);
    opportunities.splice(0, opportunities.length, ...liveItems);
    return true;
  } catch {
    return false;
  }
}

let currentLanguage = 'ru';
let isLoggedIn = false;
let currentOpportunityId = null;
let currentTypeFilter = 'all';
let requestedOpportunityId = null;
const FAVORITES_KEY = 'tramplin_favorite_opportunities';
const opportunityChatContacts = {
  1: 'team@codeforge.local',
  2: 'jobs@nebulasoft.local',
  3: 'career@bytebridge.local',
  4: 'team@codeforge.local',
  5: 'jobs@nebulasoft.local',
};
let map;
let placemarks = [];

let filters = {
  remote: false,
  office: false,
  hybrid: false,
  languages: [],
  experience: []
};

function getStoredToken() {
  return localStorage.getItem('tramplin_token') || sessionStorage.getItem('tramplin_token');
}

function isAuthorized() {
  return isLoggedIn || Boolean(getStoredToken());
}

function getStoredUser() {
  try {
    const raw = localStorage.getItem('tramplin_user') || sessionStorage.getItem('tramplin_user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function isEmployerUser() {
  const user = getStoredUser();
  return Boolean(user && user.role === 'employer');
}

function getCurrentUserId() {
  const user = getStoredUser();
  const id = Number(user?.id);
  return Number.isFinite(id) ? id : null;
}

function canEditOpportunity(opp) {
  const currentUserId = getCurrentUserId();
  const ownerId = Number(opp?.ownerId);
  return Number.isFinite(currentUserId) && Number.isFinite(ownerId) && currentUserId === ownerId;
}

async function openOpportunityChat(opp) {
  if (!isAuthorized()) {
    openModal('loginModal');
    return;
  }

  const token = getStoredToken();
  const ownerId = Number(opp?.ownerId);
  const title = opp?.title?.[currentLanguage] || opp?.title?.ru || opp?.title?.en || '';

  if (Number.isFinite(ownerId) && token) {
    const response = await fetch('/chat/threads', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        participant_user_id: ownerId,
        opening_message: currentLanguage === 'ru'
          ? `Здравствуйте! Хочу обсудить ${isSignupOpportunity(opp?.type) ? 'мероприятие' : 'возможность'} "${title}".`
          : `Hello! I would like to discuss the ${opp?.type === 'career_event' ? 'event' : 'opportunity'} "${title}".`,
      }),
    });

    if (!response.ok) {
      const payload = await response.json().catch(() => ({}));
      throw new Error(
        typeof payload.detail === 'string'
          ? payload.detail
          : (currentLanguage === 'ru' ? 'Не удалось открыть чат.' : 'Could not open chat.')
      );
    }

    window.dispatchEvent(new CustomEvent('tramplin:open-chat-widget'));
    return;
  }

  if (typeof window.startHireChatWithIdentity === 'function') {
    const fallbackIdentity = String(opp?.contactEmail || '').trim() || opportunityChatContacts[opp?.id] || '';
    if (!fallbackIdentity) {
      throw new Error(currentLanguage === 'ru' ? 'Не удалось определить собеседника для чата.' : 'Could not detect chat participant.');
    }
    await window.startHireChatWithIdentity(
      fallbackIdentity,
      currentLanguage === 'ru'
        ? `Здравствуйте! Хочу обсудить ${isSignupOpportunity(opp?.type) ? 'мероприятие' : 'возможность'} "${title}".`
        : `Hello! I would like to discuss the ${opp?.type === 'career_event' ? 'event' : 'opportunity'} "${title}".`
    );
    return;
  }

  throw new Error(currentLanguage === 'ru' ? 'Чат недоступен.' : 'Chat is unavailable.');
}

function saveApplicationRecord(record) {
  const key = 'tramplin_applications';
  const raw = localStorage.getItem(key) || '[]';
  let items = [];
  try {
    items = JSON.parse(raw);
  } catch {
    items = [];
  }

  const normalized = {
    opportunity_id: Number(record.opportunity_id),
    company_name: record.company_name || '\u041a\u043e\u043c\u043f\u0430\u043d\u0438\u044f',
    title: record.title || record.opportunity_title || '\u0412\u043e\u0437\u043c\u043e\u0436\u043d\u043e\u0441\u0442\u044c',
    opportunity_title: record.opportunity_title || record.title || '\u0412\u043e\u0437\u043c\u043e\u0436\u043d\u043e\u0441\u0442\u044c',
    applied_at: record.applied_at || record.created_at || new Date().toISOString(),
    created_at: record.created_at || record.applied_at || new Date().toISOString(),
    status: record.status || 'pending',
  };

  const next = [
    normalized,
    ...items.filter((item) => Number(item.opportunity_id) !== normalized.opportunity_id),
  ];
  localStorage.setItem(key, JSON.stringify(next));
}

function getFavoriteIds() {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.map((id) => Number(id)).filter(Boolean) : [];
  } catch {
    return [];
  }
}

function isFavoriteOpportunity(opportunityId) {
  return getFavoriteIds().includes(Number(opportunityId));
}

function toggleFavoriteOpportunity(opportunityId) {
  const favorites = new Set(getFavoriteIds());

  if (favorites.has(opportunityId)) {
    favorites.delete(opportunityId);
  } else {
    favorites.add(opportunityId);
  }

  localStorage.setItem(FAVORITES_KEY, JSON.stringify([...favorites]));
  renderCards();
}

function getOpportunityChatIdentity(opportunityId) {
  return opportunityChatContacts[opportunityId] || 'team@codeforge.local';
}

function getOpportunityShareUrl(opp) {
  const target = new URL('job.html', window.location.href);
  target.searchParams.set('type', opp.type || 'vacancy');
  target.searchParams.set('open', String(opp.id));
  return target.toString();
}

async function handleOpportunityApply(opportunityId) {
  const opp = opportunities.find((item) => item.id === opportunityId);
  if (!opp) return;

  if (!isAuthorized()) {
    openModal('loginModal');
    return;
  }

  const user = getStoredUser();
  if (!user || user.role !== 'seeker') {
    alert(currentLanguage === 'ru' ? '\u041e\u0442\u043a\u043b\u0438\u043a\u0438 \u0434\u043e\u0441\u0442\u0443\u043f\u043d\u044b \u0442\u043e\u043b\u044c\u043a\u043e \u0441\u043e\u0438\u0441\u043a\u0430\u0442\u0435\u043b\u044f\u043c.' : 'Only seekers can apply.');
    return;
  }

  try {
    const response = await fetch('/applications', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${getStoredToken()}`,
      },
      body: JSON.stringify({ opportunity_id: opp.id }),
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(typeof payload.detail === 'string'
        ? payload.detail
        : (currentLanguage === 'ru' ? '\u041d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u043e\u0442\u043f\u0440\u0430\u0432\u0438\u0442\u044c \u043e\u0442\u043a\u043b\u0438\u043a.' : 'Could not send application.'));
    }

    saveApplicationRecord({
      opportunity_id: payload.opportunity_id || opp.id,
      company_name: payload.company_name || opp.company.ru,
      opportunity_title: payload.opportunity_title || opp.title.ru,
      created_at: payload.created_at || new Date().toISOString(),
      status: payload.status || 'pending',
    });
    alert(
      currentLanguage === 'ru'
        ? `\u0412\u044b ${isSignupOpportunity(opp.type) ? '\u0437\u0430\u043f\u0438\u0441\u0430\u043b\u0438\u0441\u044c \u043d\u0430 \u043c\u0435\u0440\u043e\u043f\u0440\u0438\u044f\u0442\u0438\u0435' : '\u043e\u0442\u043a\u043b\u0438\u043a\u043d\u0443\u043b\u0438\u0441\u044c \u043d\u0430 \u043f\u0440\u0435\u0434\u043b\u043e\u0436\u0435\u043d\u0438\u0435'}!`
        : `You have ${isSignupOpportunity(opp.type) ? 'signed up for the event' : 'applied'}!`
    );
    window.dispatchEvent(new CustomEvent('tramplin:application-created'));
  } catch (error) {
    alert(error instanceof Error ? error.message : (currentLanguage === 'ru' ? '\u041d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u043e\u0442\u043f\u0440\u0430\u0432\u0438\u0442\u044c \u043e\u0442\u043a\u043b\u0438\u043a.' : 'Could not send application.'));
  }
}

async function handleOpportunityContact(opportunityId) {
  const opp = opportunities.find((item) => item.id === opportunityId);
  if (!opp) return;
  try {
    await openOpportunityChat(opp);
  } catch (error) {
    alert(error instanceof Error ? error.message : (currentLanguage === 'ru' ? 'Не удалось открыть чат.' : 'Could not open chat.'));
  }
}

async function handleOpportunityShare(opportunityId) {
  const opp = opportunities.find((item) => item.id === opportunityId);
  if (!opp) return;

  if (!isAuthorized()) {
    openModal('loginModal');
    return;
  }

  if (typeof window.shareOpportunityViaChat === 'function') {
    await window.shareOpportunityViaChat({
      id: opp.id,
      type: opp.type,
      title: getLocalizedText(opp.title, currentLanguage === 'ru' ? 'Вакансия' : 'Vacancy'),
      company: getLocalizedText(opp.company, currentLanguage === 'ru' ? 'Компания' : 'Company'),
      location: opp.location,
      url: getOpportunityShareUrl(opp),
    });
    return;
  }

  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(getOpportunityShareUrl(opp));
    alert(currentLanguage === 'ru' ? 'Ссылка скопирована.' : 'Link copied.');
    return;
  }

  alert(currentLanguage === 'ru' ? 'Поделиться сейчас не удалось.' : 'Could not share right now.');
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
  return data.filter(opp => {
    if (currentTypeFilter !== 'all' && opp.type !== currentTypeFilter) return false;

    if (filters.remote && opp.locationType !== 'remote') return false;
    if (filters.office && opp.locationType !== 'office') return false;
    if (filters.hybrid && opp.locationType !== 'hybrid') return false;

    if (filters.languages.length > 0) {
      const hasLanguage = getLocalizedList(opp.tags).some(tag =>
        filters.languages.some(lang => tag.toLowerCase().includes(lang.toLowerCase()))
      );
      if (!hasLanguage) return false;
    }

    if (filters.experience.length > 0 && !filters.experience.includes(opp.experience)) return false;

    return true;
  });
}

function renderCards() {
  const container = document.getElementById('cardsContainer');
  const filtered = applyFiltersToData(opportunities);
  const employerView = isEmployerUser();
  const count = filtered.length;
  document.getElementById('resultsCount').textContent = count + ' ' + (currentLanguage === 'ru' ? getWord(count, 'ru') : (count === 1 ? 'result' : 'results'));

  if (filtered.length === 0) {
    container.innerHTML = '<div class="no-results">' + (currentLanguage === 'ru' ? '\u041d\u0438\u0447\u0435\u0433\u043e \u043d\u0435 \u043d\u0430\u0439\u0434\u0435\u043d\u043e' : 'Nothing found') + '</div>';
    return;
  }

  container.innerHTML = filtered.map((opp) => {
    const title = getLocalizedText(opp.title, currentLanguage === 'ru' ? 'Вакансия' : 'Vacancy');
    const company = getLocalizedText(opp.company, currentLanguage === 'ru' ? 'Компания' : 'Company');
    const description = getLocalizedText(opp.fullDesc, '');
    const tags = getLocalizedList(opp.tags);
    const salary = getLocalizedText(opp.salary, currentLanguage === 'ru' ? 'По договоренности' : 'Negotiable');
    const date = getLocalizedText(opp.date, currentLanguage === 'ru' ? 'Опубликовано недавно' : 'Posted recently');
    let salaryOrDate = '';
    if (opp.type === 'vacancy' || opp.type === 'internship') {
      salaryOrDate = `
        <div class="salary">${formatSalaryDisplay(salary, currentLanguage)}</div>
        <div class="published-at">${date}</div>
      `;
    } else {
      salaryOrDate = `<div class="date">${date}</div>`;
    }

    const cardActions = employerView
      ? `
          ${canEditOpportunity(opp) ? `
            <button class="btn-edit-card icon-only" data-id="${opp.id}" title="${currentLanguage === 'ru' ? 'Редактировать' : 'Edit'}">
              <i data-lucide="pencil"></i>
            </button>
          ` : ''}
          <button class="btn-contact-card icon-only" data-id="${opp.id}" title="${currentLanguage === 'ru' ? '\u0421\u0432\u044f\u0437\u0430\u0442\u044c\u0441\u044f' : 'Contact'}">
            <i data-lucide="messages-square"></i>
          </button>
          <button class="btn-share-card icon-only" data-id="${opp.id}" title="${currentLanguage === 'ru' ? '\u041f\u043e\u0434\u0435\u043b\u0438\u0442\u044c\u0441\u044f' : 'Share'}">
            <i data-lucide="share-2"></i>
          </button>
        `
      : `
          <button class="btn-favorite-card icon-only${isFavoriteOpportunity(opp.id) ? ' active' : ''}" data-id="${opp.id}" title="${currentLanguage === 'ru' ? '\u0418\u0437\u0431\u0440\u0430\u043d\u043d\u043e\u0435' : 'Favorite'}">
            <i data-lucide="heart"></i>
          </button>
          <button class="btn-apply-card icon-only" data-id="${opp.id}" title="${currentLanguage === 'ru' ? (isSignupOpportunity(opp.type) ? '\u0417\u0430\u043f\u0438\u0441\u0430\u0442\u044c\u0441\u044f' : '\u041e\u0442\u043a\u043b\u0438\u043a\u043d\u0443\u0442\u044c\u0441\u044f') : (isSignupOpportunity(opp.type) ? 'Sign up' : 'Apply')}">
            <i data-lucide="send"></i>
          </button>
          <button class="btn-contact-card icon-only" data-id="${opp.id}" title="${currentLanguage === 'ru' ? '\u0421\u0432\u044f\u0437\u0430\u0442\u044c\u0441\u044f' : 'Contact'}">
            <i data-lucide="messages-square"></i>
          </button>
          <button class="btn-share-card icon-only" data-id="${opp.id}" title="${currentLanguage === 'ru' ? '\u041f\u043e\u0434\u0435\u043b\u0438\u0442\u044c\u0441\u044f' : 'Share'}">
            <i data-lucide="share-2"></i>
          </button>
        `;

    return `
      <div class="opportunity-card type-${opp.type}${employerView ? ' employer-compact' : ''}" data-id="${opp.id}">
        <h3>${title}</h3>
        <div class="company"><i data-lucide="building-2"></i> ${company}</div>
        <div class="card-description">${description.slice(0, 170)}${description.length > 170 ? '...' : ''}</div>
        ${salaryOrDate}
        <div class="tags">
          ${tags.slice(0, 4).map((tag) => `<span class="tag"><i data-lucide="tag"></i>${tag}</span>`).join('')}
        </div>
        <div class="card-actions">
          ${cardActions}
          <button class="btn-details icon-only" data-id="${opp.id}" title="${currentLanguage === 'ru' ? '\u041f\u043e\u0434\u0440\u043e\u0431\u043d\u0435\u0435' : 'Details'}">
            <i data-lucide="circle-help"></i>
          </button>
        </div>
      </div>
    `;
  }).join('');

  if (window.lucide) lucide.createIcons();

  document.querySelectorAll('.btn-favorite-card').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.getAttribute('data-id'), 10);
      toggleFavoriteOpportunity(id);
    });
  });

  document.querySelectorAll('.btn-apply-card').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.getAttribute('data-id'), 10);
      handleOpportunityApply(id);
    });
  });

  document.querySelectorAll('.btn-contact-card').forEach((btn) => {
    btn.addEventListener('click', async (e) => {
      e.stopPropagation();
      const id = parseInt(btn.getAttribute('data-id'), 10);
      await handleOpportunityContact(id);
    });
  });

  document.querySelectorAll('.btn-share-card').forEach((btn) => {
    btn.addEventListener('click', async (e) => {
      e.stopPropagation();
      const id = parseInt(btn.getAttribute('data-id'), 10);
      await handleOpportunityShare(id);
    });
  });

  document.querySelectorAll('.btn-edit-card').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.getAttribute('data-id'), 10);
      if (id) {
        window.location.href = `vacansia.html?edit=${encodeURIComponent(String(id))}`;
      }
    });
  });

  document.querySelectorAll('.btn-details').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.getAttribute('data-id'), 10);
      openDetailModal(id);
    });
  });

  document.querySelectorAll('.opportunity-card').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (
        e.target.closest('.btn-favorite-card') ||
        e.target.closest('.btn-apply-card') ||
        e.target.closest('.btn-contact-card') ||
        e.target.closest('.btn-share-card') ||
        e.target.closest('.btn-edit-card') ||
        e.target.classList.contains('btn-details')
      ) return;
      const id = parseInt(card.getAttribute('data-id'), 10);
      const selected = opportunities.find((item) => item.id === id);
      if (employerView && selected && canEditOpportunity(selected)) {
        window.location.href = `vacansia.html?edit=${encodeURIComponent(String(id))}`;
        return;
      }
      openDetailModal(id);
    });
  });
}

function openDetailModal(opportunityId) {
  currentOpportunityId = opportunityId;
  const opp = opportunities.find((o) => o.id === opportunityId);
  const employerView = isEmployerUser();
  if (!opp) return;

  const title = getLocalizedText(opp.title, currentLanguage === 'ru' ? 'Вакансия' : 'Vacancy');
  const company = getLocalizedText(opp.company, currentLanguage === 'ru' ? 'Компания' : 'Company');
  const salary = getLocalizedText(opp.salary, currentLanguage === 'ru' ? 'По договоренности' : 'Negotiable');
  const date = getLocalizedText(opp.date, currentLanguage === 'ru' ? 'Опубликовано недавно' : 'Posted recently');
  const tags = getLocalizedList(opp.tags);
  const description = getLocalizedText(opp.fullDesc, '');
  const requirements = getLocalizedList(opp.requirements);
  const conditions = getLocalizedList(opp.conditions);

  document.getElementById('detailTitle').textContent = title;
  document.getElementById('detailCompany').innerHTML = `<i data-lucide="building-2"></i> ${company}`;

  let salaryOrDate = '';
  if (opp.type === 'vacancy' || opp.type === 'internship') {
    salaryOrDate = `
      <div class="detail-salary">${formatSalaryDisplay(salary, currentLanguage)}</div>
      <div class="detail-published-at">${date}</div>
    `;
  } else {
    salaryOrDate = `<div class="detail-date">${date}</div>`;
  }

  const body = document.getElementById('detailBody');
  body.innerHTML = `
    ${salaryOrDate}
    <div class="detail-tags">
      ${tags.map((tag) => `<span class="tag"><i data-lucide="tag"></i>${tag}</span>`).join('')}
    </div>
    <div class="detail-section">
      <h3><i data-lucide="file-text"></i> ${currentLanguage === 'ru' ? '\u041e\u043f\u0438\u0441\u0430\u043d\u0438\u0435' : 'Description'}</h3>
      <p>${description}</p>
    </div>
    <div class="detail-section">
      <h3><i data-lucide="check-circle"></i> ${currentLanguage === 'ru' ? '\u0422\u0440\u0435\u0431\u043e\u0432\u0430\u043d\u0438\u044f' : 'Requirements'}</h3>
      <ul>${requirements.map((req) => `<li>${req}</li>`).join('')}</ul>
    </div>
    <div class="detail-section">
      <h3><i data-lucide="star"></i> ${currentLanguage === 'ru' ? '\u0423\u0441\u043b\u043e\u0432\u0438\u044f' : 'Conditions'}</h3>
      <ul>${conditions.map((cond) => `<li>${cond}</li>`).join('')}</ul>
    </div>
    ${employerView ? '' : `<button class="btn-apply" id="applyFromDetail">${currentLanguage === 'ru' ? (isSignupOpportunity(opp.type) ? '\u0417\u0430\u043f\u0438\u0441\u0430\u0442\u044c\u0441\u044f' : '\u041e\u0442\u043a\u043b\u0438\u043a\u043d\u0443\u0442\u044c\u0441\u044f') : (isSignupOpportunity(opp.type) ? 'Sign up' : 'Apply')}</button>`}
  `;

  if (window.lucide) lucide.createIcons();

  const applyButton = document.getElementById('applyFromDetail');
  if (applyButton) {
    applyButton.addEventListener('click', () => {
      if (!isLoggedIn) {
        closeModal('detailModal');
        openModal('loginModal');
      } else {
        alert(currentLanguage === 'ru' ? `\u0412\u044b ${isSignupOpportunity(opp.type) ? '\u0437\u0430\u043f\u0438\u0441\u0430\u043b\u0438\u0441\u044c \u043d\u0430 \u043c\u0435\u0440\u043e\u043f\u0440\u0438\u044f\u0442\u0438\u0435' : '\u043e\u0442\u043a\u043b\u0438\u043a\u043d\u0443\u043b\u0438\u0441\u044c \u043d\u0430 \u043f\u0440\u0435\u0434\u043b\u043e\u0436\u0435\u043d\u0438\u0435'}!` : `You have ${isSignupOpportunity(opp.type) ? 'signed up for the event' : 'applied'}!`);
      }
    });
  }

  openModal('detailModal');
}

ymaps.ready(initMap);

function initMap() {
  map = new ymaps.Map('map', {
    center: [55.76, 37.64],
    zoom: 10,
    controls: ['zoomControl', 'fullscreenControl']
  });
  map.options.set('preset', 'islands#darkIcon');
  updateMapMarkers();
}

function updateMapMarkers() {
  if (!map) return;
  placemarks.forEach(p => map.geoObjects.remove(p));
  placemarks = [];

  const filtered = applyFiltersToData(opportunities);
  filtered.forEach(opp => {
    if (!opp.coords) return; // нет координат – не показываем
    const typeMeta = getOpportunityTypeMeta(opp.type, currentLanguage);
    const placemark = new ymaps.Placemark(opp.coords, {
      hintContent: getLocalizedText(opp.company, currentLanguage === 'ru' ? 'Компания' : 'Company'),
      balloonContent: `<div style="color: #000; padding: 8px;"><b>${getLocalizedText(opp.company, currentLanguage === 'ru' ? 'Компания' : 'Company')}</b><br>${getLocalizedText(opp.title, currentLanguage === 'ru' ? 'Возможность' : 'Opportunity')}<br><span style="color: ${typeMeta.color}">${getTypeLabel(opp.type)}</span></div>`
    }, {
      iconLayout: 'default#imageWithContent',
      iconImageHref: '',
      iconContent: typeMeta.icon,
      iconImageSize: [36, 36],
      iconContentOffset: [0, 0],
      iconContentLayout: ymaps.templateLayoutFactory.createClass(
        `<div style="width: 36px; height: 36px; border-radius: 50%; background: ${typeMeta.color}; display: flex; align-items: center; justify-content: center; color: white; font-size: 16px;">${typeMeta.icon}</div>`
      )
    });
    placemark.properties.set('cardId', opp.id);
    map.geoObjects.add(placemark);
    placemarks.push(placemark);
  });
}

function updateMapMarkers() {
  if (!map) return;
  placemarks.forEach((placemark) => map.geoObjects.remove(placemark));
  placemarks = [];

  const filtered = applyFiltersToData(opportunities);
  const mappedItems = filtered.filter((opp) => !opp.coordinatesFallback && Array.isArray(opp.coords) && opp.coords.length === 2);
  const coordinateGroups = buildCoordinateGroups(mappedItems);

  mappedItems.forEach((opp) => {
    const typeMeta = getOpportunityTypeMeta(opp.type, currentLanguage);
    const markerCoords = resolveMarkerCoords(opp, coordinateGroups);
    const title = getLocalizedText(opp.title, currentLanguage === 'ru' ? 'Возможность' : 'Opportunity');
    const company = getLocalizedText(opp.company, currentLanguage === 'ru' ? 'Компания' : 'Company');
    const placemark = new ymaps.Placemark(markerCoords, {
      hintContent: `<div style="padding: 6px 8px; color: #0f172a; font-family: Inter, Segoe UI, Arial, sans-serif; max-width: 220px;"><div style="font-size: 12px; color: ${typeMeta.color}; font-weight: 700; margin-bottom: 2px;">${escapeHtml(typeMeta.label)}</div><div style="font-size: 13px; font-weight: 700; line-height: 1.3;">${escapeHtml(title)}</div><div style="font-size: 12px; color: #475569; margin-top: 2px;">${escapeHtml(company)}</div></div>`,
      balloonContent: renderMapBalloonContent(opp),
    }, {
      iconLayout: 'default#imageWithContent',
      iconImageHref: '',
      iconContent: typeMeta.icon,
      iconColor: typeMeta.color,
      iconImageSize: [40, 40],
      iconContentOffset: [0, 0],
      hideIconOnBalloonOpen: false,
      openBalloonOnClick: true,
      iconShape: {
        type: 'Circle',
        coordinates: [20, 20],
        radius: 24,
      },
      iconContentLayout: ymaps.templateLayoutFactory.createClass(
        '<div style="width: 40px; height: 40px; border-radius: 50%; background: {{ properties.iconColor }}; display: flex; align-items: center; justify-content: center; color: white; font-size: 16px; box-shadow: 0 10px 22px rgba(15, 23, 42, 0.24); border: 3px solid rgba(255,255,255,0.96); cursor: pointer;">{{ properties.iconContent }}</div>'
      )
    });
    placemark.properties.set('iconColor', typeMeta.color);
    placemark.properties.set('iconContent', typeMeta.icon);
    placemark.properties.set('cardId', opp.id);
    placemark.events.add('click', () => {
      if (!placemark.balloon.isOpen()) {
        placemark.balloon.open();
      }
    });
    map.geoObjects.add(placemark);
    placemarks.push(placemark);
  });

  if (placemarks.length > 1) {
    const bounds = map.geoObjects.getBounds();
    if (bounds) {
      map.setBounds(bounds, { checkZoomRange: true, zoomMargin: [60, 60, 60, 60] });
    }
  } else if (placemarks.length === 1) {
    map.setCenter(placemarks[0].geometry.getCoordinates(), 12, { checkZoomRange: true });
  }
}

function getTypeLabel(type) {
  const labels = {
    ru: { vacancy: 'Вакансия', internship: 'Стажировка', mentorship: 'Менторство', career_event: 'Мероприятие' },
    en: { vacancy: 'Vacancy', internship: 'Internship', mentorship: 'Mentorship', career_event: 'Event' }
  };
  return labels[currentLanguage][type];
}

function getWord(count, lang) {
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
  const texts = {
    ru: {
      opportunitiesTitle: 'Возможности',
      filtersTitle: 'Фильтры',
      workType: 'Тип занятости',
      remoteLabel: 'Удалённая работа',
      officeLabel: 'В офисе',
      hybridLabel: 'Гибрид',
      programmingLanguages: 'Навыки',
      experienceLevel: 'Опыт работы',
      noExpLabel: 'Нет опыта',
      juniorLabel: 'Junior',
      middleLabel: 'Middle',
      seniorLabel: 'Senior',
      clearFilters: 'Сбросить фильтры'
    },
    en: {
      opportunitiesTitle: 'Opportunities',
      filtersTitle: 'Filters',
      workType: 'Work type',
      remoteLabel: 'Remote',
      officeLabel: 'Office',
      hybridLabel: 'Hybrid',
      programmingLanguages: 'Skills',
      experienceLevel: 'Experience',
      noExpLabel: 'No experience',
      juniorLabel: 'Junior',
      middleLabel: 'Middle',
      seniorLabel: 'Senior',
      clearFilters: 'Clear filters'
    }
  };
  const t = texts[lang];
  document.getElementById('opportunitiesTitle').textContent = t.opportunitiesTitle;
  document.getElementById('filtersTitle').textContent = t.filtersTitle;
  document.getElementById('workType').textContent = t.workType;
  document.getElementById('remoteLabel').textContent = t.remoteLabel;
  document.getElementById('officeLabel').textContent = t.officeLabel;
  document.getElementById('hybridLabel').textContent = t.hybridLabel;
  document.getElementById('programmingLanguages').textContent = t.programmingLanguages;
  document.getElementById('experienceLevel').textContent = t.experienceLevel;
  document.getElementById('noExpLabel').textContent = t.noExpLabel;
  document.getElementById('juniorLabel').textContent = t.juniorLabel;
  document.getElementById('middleLabel').textContent = t.middleLabel;
  document.getElementById('seniorLabel').textContent = t.seniorLabel;
  document.getElementById('clearFilters').textContent = t.clearFilters;

  document.querySelectorAll('#typeFilters .filter-pill').forEach(btn => {
    const type = btn.getAttribute('data-type');
    if (type === 'all') btn.textContent = lang === 'ru' ? 'Все' : 'All';
    else if (type === 'vacancy') btn.textContent = lang === 'ru' ? 'Вакансии' : 'Vacancies';
    else if (type === 'internship') btn.textContent = lang === 'ru' ? 'Стажировки' : 'Internships';
    else if (type === 'mentorship') btn.textContent = lang === 'ru' ? 'Менторство' : 'Mentorship';
    else if (type === 'career_event') btn.textContent = lang === 'ru' ? 'Мероприятия' : 'Events';
  });

  renderCards();
  updateMapMarkers();
}

function initFromUrl() {
  const urlParams = new URLSearchParams(window.location.search);
  const typeParam = urlParams.get('type');
  const openParam = Number(urlParams.get('open') || 0);
  if (typeParam && ['vacancy', 'internship', 'mentorship', 'career_event'].includes(typeParam)) {
    currentTypeFilter = typeParam;
    document.querySelectorAll('#typeFilters .filter-pill').forEach(btn => {
      if (btn.getAttribute('data-type') === currentTypeFilter) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }
  requestedOpportunityId = openParam > 0 ? openParam : null;
}

document.addEventListener('DOMContentLoaded', async () => {
  initFromUrl();

  document.querySelectorAll('#typeFilters .filter-pill').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('#typeFilters .filter-pill').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      currentTypeFilter = this.getAttribute('data-type');
      renderCards();
      updateMapMarkers();
    });
  });

  document.getElementById('remoteWork').addEventListener('change', e => { filters.remote = e.target.checked; renderCards(); updateMapMarkers(); });
  document.getElementById('officeWork').addEventListener('change', e => { filters.office = e.target.checked; renderCards(); updateMapMarkers(); });
  document.getElementById('hybridWork').addEventListener('change', e => { filters.hybrid = e.target.checked; renderCards(); updateMapMarkers(); });

  document.querySelectorAll('#langTags .filter-tag').forEach(tag => {
    tag.addEventListener('click', function() {
      this.classList.toggle('active');
      const lang = this.dataset.lang;
      if (this.classList.contains('active')) {
        if (!filters.languages.includes(lang)) filters.languages.push(lang);
      } else {
        filters.languages = filters.languages.filter(l => l !== lang);
      }
      renderCards();
      updateMapMarkers();
    });
  });

  document.getElementById('noExp').addEventListener('change', e => {
    if (e.target.checked) filters.experience.push('noexp');
    else filters.experience = filters.experience.filter(exp => exp !== 'noexp');
    renderCards();
    updateMapMarkers();
  });
  document.getElementById('junior').addEventListener('change', e => {
    if (e.target.checked) filters.experience.push('junior');
    else filters.experience = filters.experience.filter(exp => exp !== 'junior');
    renderCards();
    updateMapMarkers();
  });
  document.getElementById('middle').addEventListener('change', e => {
    if (e.target.checked) filters.experience.push('middle');
    else filters.experience = filters.experience.filter(exp => exp !== 'middle');
    renderCards();
    updateMapMarkers();
  });
  document.getElementById('senior').addEventListener('change', e => {
    if (e.target.checked) filters.experience.push('senior');
    else filters.experience = filters.experience.filter(exp => exp !== 'senior');
    renderCards();
    updateMapMarkers();
  });

  document.getElementById('clearFilters').addEventListener('click', () => {
    document.getElementById('remoteWork').checked = false;
    document.getElementById('officeWork').checked = false;
    document.getElementById('hybridWork').checked = false;
    document.getElementById('noExp').checked = false;
    document.getElementById('junior').checked = false;
    document.getElementById('middle').checked = false;
    document.getElementById('senior').checked = false;
    document.querySelectorAll('#langTags .filter-tag').forEach(tag => tag.classList.remove('active'));
    filters = { remote: false, office: false, hybrid: false, languages: [], experience: [] };
    renderCards();
    updateMapMarkers();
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

  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  } else {
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js';
    script.onload = () => lucide.createIcons();
    document.head.appendChild(script);
  }

  await loadLiveOpportunities();
  await ensureRequestedOpportunityLoaded();
  renderCards();
  updateMapMarkers();
  if (requestedOpportunityId) {
    openDetailModal(requestedOpportunityId);
  }
});
