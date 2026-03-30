from pathlib import Path

from datetime import timedelta

from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session

from config import BASE_DIR, settings
from chat import router as chat_router
from curator import router as curator_router
from database import SessionLocal, ensure_sqlite_schema, engine, get_db
from applications import router as applications_router
from login import router as login_router
from models import (
    Base,
    ChatMessage,
    ChatThread,
    CuratorProfile,
    EmployerProfile,
    FavoriteItem,
    Opportunity,
    OpportunityApplication,
    SeekerContact,
    SeekerProfile,
    User,
    utc_now,
)
from opportunities import router as opportunities_router
from registration import router as registration_router
from social import router as social_router
from schemas import (
    EmployerDashboardResponse,
    EmployerProfileUpdateRequest,
    SeekerDashboardResponse,
    SeekerProfileUpdateRequest,
    UserSettingsResponse,
    UserSettingsUpdateRequest,
    UserResponse,
)
from security import get_current_user, hash_password, require_role

app = FastAPI(title="Tramplin Auth API")

FRONTEND_DIR = BASE_DIR / "frontend"
LEGACY_FRONTEND_ALIASES = {
    "Главная страничка.html": "index.html",
    "Главная страничка.css": "index.css",
    "Главная страничка.js": "index.js",
    "Вакансии.html": "vacancies.html",
    "Вакансии.css": "vacancies.css",
    "Вакансии.js": "vacancies.js",
    "стажировка.html": "internship.html",
    "стажировка.css": "internship.css",
    "стажировка.js": "internship.js",
    "менторство.html": "mentorship.html",
    "менторство.css": "mentorship.css",
    "менторство.js": "mentorship.js",
    "профиль.html": "profile.html",
    "профиль.css": "profile.css",
    "профиль.js": "profile.js",
}

def resolve_landing_page() -> Path:
    index_file = FRONTEND_DIR / "index.html"
    if index_file.exists():
        return index_file

    html_files = sorted(FRONTEND_DIR.glob("*.html"))
    if html_files:
        return html_files[0]

    return index_file

LANDING_PAGE = resolve_landing_page()

def bootstrap_admin() -> None:
    db = SessionLocal()
    try:
        existing_admin = db.query(User).filter(User.email == settings.admin_email).first()
        if existing_admin:
            existing_profile = (
                db.query(CuratorProfile)
                .filter(CuratorProfile.user_id == existing_admin.id)
                .first()
            )
            if not existing_profile:
                db.add(
                    CuratorProfile(
                        user_id=existing_admin.id,
                        display_name=settings.admin_name,
                        is_admin=1,
                    )
                )
                db.commit()
            return

        admin_user = User(
            email=settings.admin_email,
            password=hash_password(settings.admin_password),
            role="curator",
        )
        db.add(admin_user)
        db.commit()
        db.refresh(admin_user)

        db.add(
            CuratorProfile(
                user_id=admin_user.id,
                display_name=settings.admin_name,
                is_admin=1,
            )
        )
        db.commit()
    finally:
        db.close()

def bootstrap_demo_opportunities() -> None:
    db = SessionLocal()
    try:
        forbidden_company_names = {
            "Яндекс",
            "VK",
            "Ozon",
            "Wildberries",
            "SberTech",
            "Авито",
            "Тинькофф",
            "Avito",
        }
        (
            db.query(Opportunity)
            .filter(Opportunity.company_name.in_(forbidden_company_names))
            .delete(synchronize_session=False)
        )
        (
            db.query(Opportunity)
            .filter(
                Opportunity.type == "mentorship",
                Opportunity.title.like("Mentorship:%with%"),
            )
            .delete(synchronize_session=False)
        )
        db.commit()

        demo_employers = [
            {
                "email": "team@codeforge.local",
                "display_name": "CodeForge HR",
                "company_name": "CodeForge Studio",
                "website": "https://codeforge.local",
                "inn": "5401122334",
                "company_email": "hr@codeforge.local",
            },
            {
                "email": "jobs@nebulasoft.local",
                "display_name": "NebulaSoft Team",
                "company_name": "NebulaSoft Lab",
                "website": "https://nebulasoft.local",
                "inn": "7712345678",
                "company_email": "jobs@nebulasoft.local",
            },
            {
                "email": "career@bytebridge.local",
                "display_name": "ByteBridge Careers",
                "company_name": "ByteBridge Systems",
                "website": "https://bytebridge.local",
                "inn": "7801234567",
                "company_email": "career@bytebridge.local",
            },
        ]

        owner_ids: dict[str, int] = {}
        for employer in demo_employers:
            user = db.query(User).filter(User.email == employer["email"]).first()
            if not user:
                user = User(
                    email=employer["email"],
                    password=hash_password("DemoPass123A"),
                    role="employer",
                )
                db.add(user)
                db.flush()

            profile = db.query(EmployerProfile).filter(EmployerProfile.user_id == user.id).first()
            if not profile:
                profile = EmployerProfile(
                    user_id=user.id,
                    display_name=employer["display_name"],
                    company_name=employer["company_name"],
                    website=employer["website"],
                    inn=employer["inn"],
                    company_email=employer["company_email"],
                    verification_method="email",
                    verification_value=employer["company_email"],
                    verification_status="approved",
                    verification_note="Demo company for contest environment.",
                )
                db.add(profile)
            owner_ids[employer["company_name"]] = user.id

        db.flush()

        published_base = utc_now()

        demo_opportunities = [
            {
                "owner_company": "CodeForge Studio",
                "title": "Frontend Developer (React)",
                "salary_text": "120000-180000",
                "description": "Команда CodeForge Studio развивает интерфейсы карьерной платформы для студентов и начинающих специалистов. Мы ищем frontend-разработчика, который поможет улучшать UX, собирать новые сценарии отклика и работать с живыми продуктами, а не с тестовыми макетами.",
                "requirements_text": "React\nTypeScript\nОпыт работы с REST API\nПонимание адаптивной верстки\nБазовый опыт командной разработки",
                "conditions_text": "Удаленный формат или гибрид в Москве\nГибкий график\nНаставник на испытательный срок\nРеальные продуктовые задачи",
                "tags_text": "React,TypeScript,UI",
                "type": "vacancy",
                "location": "Москва",
                "location_type": "hybrid",
                "experience": "junior",
                "latitude": "55.751244",
                "longitude": "37.618423",
                "status": "active",
                "created_at": published_base - timedelta(days=2),
            },
            {
                "owner_company": "NebulaSoft Lab",
                "title": "Backend Intern (Python)",
                "salary_text": "50000-70000",
                "description": "Стажировка для тех, кто хочет вкатиться в backend через реальные задачи: API, базы данных, тестирование и документация. Внутри программы есть наставник, ревью кода и понятный план роста на 3 месяца.",
                "requirements_text": "Python\nSQL\nGit\nГотовность быстро учиться",
                "conditions_text": "Офис в Казани\nНаставник и weekly one-to-one\n3 месяца\nВозможность получить оффер",
                "tags_text": "Python,FastAPI,SQL",
                "type": "internship",
                "location": "Казань",
                "location_type": "office",
                "experience": "noexp",
                "latitude": "55.796127",
                "longitude": "49.106414",
                "status": "active",
                "created_at": published_base - timedelta(days=1),
            },
            {
                "owner_company": "ByteBridge Systems",
                "title": "Mentorship: Junior Data Engineer",
                "salary_text": "",
                "description": "Программа менторства для junior-специалистов, которые хотят расти в data engineering. Участники разбирают ETL, хранение данных, пайплайны и получают обратную связь по pet-проектам.",
                "requirements_text": "Python\nОсновы БД\nИнтерес к аналитике и пайплайнам",
                "conditions_text": "Онлайн\n8 недель\nЕженедельные встречи\nРазбор резюме и проектов",
                "tags_text": "Mentorship,Python,Data",
                "type": "mentorship",
                "location": "Новосибирск",
                "location_type": "remote",
                "experience": "junior",
                "latitude": "55.008353",
                "longitude": "82.935733",
                "status": "active",
                "created_at": published_base - timedelta(days=6),
            },
            {
                "owner_company": "CodeForge Studio",
                "title": "Mentorship: Frontend Growth",
                "salary_text": "",
                "description": "Практическая менторская программа для начинающих frontend-разработчиков. Ведёт Анна Ковалёва, product/frontend mentor с опытом запуска интерфейсов в edtech и hrtech-проектах. Фокус на React, архитектуре компонентов и разборе портфолио.",
                "requirements_text": "Базовый JavaScript\nПонимание HTML/CSS\nОпыт учебных или pet-проектов",
                "conditions_text": "Онлайн\n5 недель\nГрупповые созвоны + личная обратная связь\nИтоговый разбор резюме",
                "tags_text": "Mentorship,Frontend,React,Portfolio",
                "type": "mentorship",
                "location": "Москва",
                "location_type": "remote",
                "experience": "junior",
                "latitude": "55.751244",
                "longitude": "37.618423",
                "status": "active",
                "created_at": published_base - timedelta(days=7),
            },
            {
                "owner_company": "NebulaSoft Lab",
                "title": "Mentorship: QA Career Start",
                "salary_text": "",
                "description": "Менторская дорожка для тех, кто хочет начать путь в QA. Программу ведёт Илья Смирнов, QA lead и ментор внутренних стажировок. Участники учатся строить тест-план, работать с API и готовиться к первому техническому собеседованию.",
                "requirements_text": "Внимательность\nБазовое понимание web\nГотовность к практике",
                "conditions_text": "Онлайн\n6 недель\nДомашние задания с ревью\nMock-интервью в конце программы",
                "tags_text": "Mentorship,QA,Testing,API",
                "type": "mentorship",
                "location": "Екатеринбург",
                "location_type": "remote",
                "experience": "noexp",
                "latitude": "56.838926",
                "longitude": "60.605703",
                "status": "active",
                "created_at": published_base - timedelta(days=5, hours=12),
            },
            {
                "owner_company": "CodeForge Studio",
                "title": "DevOps Engineer",
                "salary_text": "160000-240000",
                "description": "Ищем DevOps-инженера в команду внутренней платформы. Нужно поддерживать CI/CD, Docker-окружение, логирование, мониторинг и помогать разработчикам делать поставку сервисов стабильной и предсказуемой.",
                "requirements_text": "Docker\nLinux\nCI/CD\nБазовое понимание сетей",
                "conditions_text": "Гибрид в Санкт-Петербурге\nОфициальное оформление\nТехника от компании\nКоманда platform engineering",
                "tags_text": "DevOps,Docker,CI/CD",
                "type": "vacancy",
                "location": "Санкт-Петербург",
                "location_type": "hybrid",
                "experience": "middle",
                "latitude": "59.934280",
                "longitude": "30.335099",
                "status": "active",
                "created_at": published_base - timedelta(days=4),
            },
            {
                "owner_company": "NebulaSoft Lab",
                "title": "QA Internship",
                "salary_text": "45000-60000",
                "description": "Стажировка для начинающих QA-инженеров. Вы будете проверять web-продукты, описывать баги, работать с API и постепенно подключаться к автоматизации smoke-сценариев.",
                "requirements_text": "Базовый SQL\nPostman\nВнимательность к деталям",
                "conditions_text": "Удаленно\nЧастичная занятость\nПоддержка ментора\nГибкий график под учебу",
                "tags_text": "QA,Testing,Postman",
                "type": "internship",
                "location": "Екатеринбург",
                "location_type": "remote",
                "experience": "noexp",
                "latitude": "56.838926",
                "longitude": "60.605703",
                "status": "active",
                "created_at": published_base - timedelta(days=3),
            },
            {
                "owner_company": "ByteBridge Systems",
                "title": "Mentorship: Backend Architecture",
                "salary_text": "",
                "description": "Менторская программа по backend-архитектуре: обсуждение проектных решений, выбор стека, code review и план развития для junior/middle backend-разработчиков.",
                "requirements_text": "Опыт backend от 6 месяцев\nПонимание HTTP и работы API",
                "conditions_text": "Онлайн\n6 недель\nЛичный ментор\nФинальная консультация по карьерному треку",
                "tags_text": "Architecture,Backend,Mentorship",
                "type": "mentorship",
                "location": "Нижний Новгород",
                "location_type": "remote",
                "experience": "middle",
                "latitude": "56.296503",
                "longitude": "43.936059",
                "status": "active",
                "created_at": published_base - timedelta(days=8),
            },
            {
                "owner_company": "ByteBridge Systems",
                "title": "Mentorship: Python API Design",
                "salary_text": "",
                "description": "Индивидуально-групповая программа под руководством Марии Ореховой, backend engineer и наставника junior-команд. Разбираем проектирование REST API, валидацию, тесты и устойчивую структуру сервисов на Python.",
                "requirements_text": "Python\nОсновы HTTP\nБазовый SQL",
                "conditions_text": "Онлайн\n7 недель\nЕженедельный code review\nПодготовка учебного кейса в портфолио",
                "tags_text": "Mentorship,Python,API,Backend",
                "type": "mentorship",
                "location": "Нижний Новгород",
                "location_type": "remote",
                "experience": "junior",
                "latitude": "56.296503",
                "longitude": "43.936059",
                "status": "active",
                "created_at": published_base - timedelta(days=4, hours=8),
            },
            {
                "owner_company": "CodeForge Studio",
                "title": "Career Day: Frontend Start",
                "salary_text": "",
                "description": "Очный карьерный день для студентов и выпускников, которые хотят начать путь во frontend. В программе: мини-лекции от команды продукта, экспресс-разбор резюме, практический воркшоп по React и открытая сессия вопросов с нанимающими менеджерами.",
                "requirements_text": "Интерес к frontend\nБазовые знания HTML/CSS/JavaScript\nГотовность принести резюме или портфолио",
                "conditions_text": "Очное участие\n12 апреля\nОфис CodeForge Studio\nБесплатная регистрация\nНетворкинг после основной программы",
                "tags_text": "Career Event,Frontend,React,Resume",
                "type": "career_event",
                "location": "Москва",
                "location_type": "office",
                "experience": "noexp",
                "latitude": "55.751244",
                "longitude": "37.618423",
                "status": "active",
                "created_at": published_base - timedelta(days=1, hours=6),
            },
            {
                "owner_company": "NebulaSoft Lab",
                "title": "Hackathon Weekend: Backend & Data",
                "salary_text": "",
                "description": "Двухдневный хакатон для студентов и junior-специалистов. Команды решают прикладные кейсы по backend и аналитике данных, получают обратную связь от инженеров NebulaSoft и могут попасть в кадровый резерв компании.",
                "requirements_text": "Python или Java\nБазовые знания SQL\nКомандная работа\nИнтерес к backend и data",
                "conditions_text": "Гибридный формат\n19-20 апреля\nКазань + онлайн-подключение\nПризы и fast-track интервью для сильных команд",
                "tags_text": "Career Event,Hackathon,Backend,Data,SQL",
                "type": "career_event",
                "location": "Казань",
                "location_type": "hybrid",
                "experience": "junior",
                "latitude": "55.796127",
                "longitude": "49.106414",
                "status": "active",
                "created_at": published_base - timedelta(days=2, hours=3),
            },
            {
                "owner_company": "ByteBridge Systems",
                "title": "Open Lecture: First Job in Backend",
                "salary_text": "",
                "description": "Открытая онлайн-лекция от backend-лидов ByteBridge Systems о том, как собрать сильное junior-резюме, подготовиться к первому собеседованию и не потеряться между стажировкой и первой full-time ролью.",
                "requirements_text": "Подходит студентам и выпускникам\nМожно без коммерческого опыта",
                "conditions_text": "Онлайн\n24 апреля\nУчастие по регистрации\nПосле лекции будет сессия вопросов и ответов",
                "tags_text": "Career Event,Lecture,Backend,Junior,Career",
                "type": "career_event",
                "location": "Нижний Новгород",
                "location_type": "remote",
                "experience": "noexp",
                "latitude": "56.296503",
                "longitude": "43.936059",
                "status": "active",
                "created_at": published_base - timedelta(days=3, hours=10),
            },
            {
                "owner_company": "ByteBridge Systems",
                "title": "Junior Backend Developer (Python)",
                "salary_text": "90000-140000",
                "description": "Вакансия для начинающего backend-разработчика. Нужно поддерживать API, работать с PostgreSQL, дорабатывать внутренние сервисы и участвовать в code review вместе с наставником.",
                "requirements_text": "Python\nFastAPI или Django\nSQL\nGit",
                "conditions_text": "Удаленно\nПолная занятость\nНаставник в первые месяцы\nПересмотр зарплаты после испытательного срока",
                "tags_text": "Python,FastAPI,PostgreSQL,Backend",
                "type": "vacancy",
                "location": "Нижний Новгород",
                "location_type": "remote",
                "experience": "junior",
                "latitude": "56.296503",
                "longitude": "43.936059",
                "status": "active",
                "created_at": published_base - timedelta(days=5),
            },
            {
                "owner_company": "NebulaSoft Lab",
                "title": "QA Engineer",
                "salary_text": "85000-130000",
                "description": "Ищем QA-инженера, который поможет поддерживать качество платформы: ручное тестирование, smoke/regression сценарии, работа с API и подготовка тест-кейсов для новых фич.",
                "requirements_text": "Опыт ручного тестирования\nPostman\nПонимание клиент-серверного взаимодействия\nБазовый SQL",
                "conditions_text": "Удаленно или офис в Екатеринбурге\nОфициальное оформление\nГибкий график\nКоманда с сильным QA-лидом",
                "tags_text": "QA,Testing,Postman,SQL",
                "type": "vacancy",
                "location": "Екатеринбург",
                "location_type": "hybrid",
                "experience": "junior",
                "latitude": "56.838926",
                "longitude": "60.605703",
                "status": "active",
                "created_at": published_base - timedelta(days=2, hours=6),
            },
        ]

        for item in demo_opportunities:
            company_name = item["owner_company"]
            owner_id = owner_ids[company_name]
            payload = {key: value for key, value in item.items() if key != "owner_company"}
            existing = (
                db.query(Opportunity)
                .filter(
                    Opportunity.owner_id == owner_id,
                    Opportunity.company_name == company_name,
                    Opportunity.title == payload["title"],
                )
                .first()
            )
            if existing:
                for key, value in payload.items():
                    setattr(existing, key, value)
            else:
                db.add(Opportunity(owner_id=owner_id, company_name=company_name, **payload))

        db.commit()
    finally:
        db.close()

def bootstrap_demo_chats() -> None:
    db = SessionLocal()
    try:
        seeker_specs = [
            {
                "email": "anna.seeker@hirechat.local",
                "display_name": "Анна Смирнова",
                "university": "МГТУ им. Баумана",
                "faculty": "Информатика и системы управления",
                "course": "4 курс",
                "skills": "React,TypeScript,Figma",
            },
            {
                "email": "ivan.seeker@hirechat.local",
                "display_name": "Иван Крылов",
                "university": "ИТМО",
                "faculty": "Программная инженерия",
                "course": "3 курс",
                "skills": "Python,FastAPI,SQL",
            },
        ]

        seeker_ids: dict[str, int] = {}
        for item in seeker_specs:
            user = db.query(User).filter(User.email == item["email"]).first()
            if not user:
                user = User(
                    email=item["email"],
                    password=hash_password("DemoPass123A"),
                    role="seeker",
                )
                db.add(user)
                db.flush()

            profile = db.query(SeekerProfile).filter(SeekerProfile.user_id == user.id).first()
            if not profile:
                db.add(
                    SeekerProfile(
                        user_id=user.id,
                        name=item["display_name"],
                        university=item["university"],
                        faculty=item["faculty"],
                        course=item["course"],
                        skills=item["skills"],
                    )
                )
            seeker_ids[item["email"]] = user.id

        db.flush()

        codeforge = db.query(User).filter(User.email == "team@codeforge.local").first()
        nebula = db.query(User).filter(User.email == "jobs@nebulasoft.local").first()
        if not codeforge or not nebula:
            return

        demo_threads = [
            {
                "seeker_id": seeker_ids["anna.seeker@hirechat.local"],
                "employer_id": codeforge.id,
                "subject": "Frontend Developer (React)",
                "messages": [
                    (seeker_ids["anna.seeker@hirechat.local"], "Здравствуйте! Меня заинтересовала позиция Frontend Developer. Есть ли у вас тестовое задание?"),
                    (codeforge.id, "Здравствуйте, Анна. Да, сначала проводим короткий screening call, а затем отправляем mini-case по React."),
                    (seeker_ids["anna.seeker@hirechat.local"], "Отлично, могу подключиться завтра после 15:00 по Москве."),
                ],
            },
            {
                "seeker_id": seeker_ids["ivan.seeker@hirechat.local"],
                "employer_id": nebula.id,
                "subject": "Backend Intern (Python)",
                "messages": [
                    (nebula.id, "Иван, добрый день. Посмотрели ваш профиль, интересен опыт с FastAPI. Актуален ли для вас internship формат?"),
                    (seeker_ids["ivan.seeker@hirechat.local"], "Да, актуален. Особенно интересны API и работа с БД."),
                ],
            },
        ]

        for item in demo_threads:
            thread = (
                db.query(ChatThread)
                .filter(
                    ChatThread.seeker_user_id == item["seeker_id"],
                    ChatThread.employer_user_id == item["employer_id"],
                )
                .first()
            )
            if not thread:
                thread = ChatThread(
                    seeker_user_id=item["seeker_id"],
                    employer_user_id=item["employer_id"],
                    subject=item["subject"],
                )
                db.add(thread)
                db.flush()

            existing_messages = (
                db.query(ChatMessage).filter(ChatMessage.thread_id == thread.id).count()
            )
            if existing_messages:
                continue

            last_message = None
            for sender_id, body in item["messages"]:
                last_message = ChatMessage(
                    thread_id=thread.id,
                    sender_user_id=sender_id,
                    body=body,
                )
                db.add(last_message)
                db.flush()

            if last_message:
                thread.updated_at = last_message.created_at

        db.commit()
    finally:
        db.close()

def bootstrap_demo_seekers_and_activity() -> None:
    db = SessionLocal()
    try:
        seeker_specs = [
            {
                "email": "anna.seeker@hirechat.local",
                "display_name": "Анна Смирнова",
                "university": "МГТУ им. Баумана",
                "faculty": "Информатика и системы управления",
                "course": "4 курс",
                "skills": "React,TypeScript,Next.js,Figma",
                "headline": "Frontend Developer / Product-minded",
                "about": "Собираю интерфейсы для образовательных и HR-продуктов. Люблю понятный UX, дизайн-системы и быстрые продуктовые итерации.",
                "location": "Москва",
                "location_type": "hybrid",
                "experience": "junior",
                "projects": "Личный кабинет карьерного сервиса\nСервис менторских встреч\nUI kit для внутренних продуктов",
                "repos": "github.com/anna-smirnova/career-ui\ngithub.com/anna-smirnova/design-system",
                "phone": "+7 (999) 111-22-33",
                "telegram": "@anna_frontend",
                "github": "anna-smirnova",
            },
            {
                "email": "ivan.seeker@hirechat.local",
                "display_name": "Иван Крылов",
                "university": "ИТМО",
                "faculty": "Программная инженерия",
                "course": "3 курс",
                "skills": "Python,FastAPI,PostgreSQL,Docker",
                "headline": "Backend Intern / Python",
                "about": "Интересуюсь backend-разработкой, API и архитектурой сервисов. Умею быстро вливаться в продуктовые команды и закрывать прикладные задачи.",
                "location": "Санкт-Петербург",
                "location_type": "office",
                "experience": "junior",
                "projects": "API для системы заявок\nTelegram-бот для техподдержки",
                "repos": "github.com/ivan-krylov/support-api",
                "phone": "+7 (999) 222-33-44",
                "telegram": "@ivan_backend",
                "github": "ivan-krylov",
            },
            {
                "email": "sofia.data@tramplin.local",
                "display_name": "София Николаева",
                "university": "НИУ ВШЭ",
                "faculty": "Прикладная математика",
                "course": "магистратура, 1 курс",
                "skills": "Python,SQL,Airflow,Power BI",
                "headline": "Data Analyst / Junior Data Engineer",
                "about": "Работаю с аналитикой воронок, дашбордами и ETL. Ищу команду, где смогу совмещать продуктовую аналитику и инженерные задачи.",
                "location": "Москва",
                "location_type": "remote",
                "experience": "middle",
                "projects": "ETL пайплайн для маркетинговой аналитики\nДашборд retention по cohort analysis",
                "repos": "github.com/sofia-data/etl-pipeline\ngithub.com/sofia-data/powerbi-cases",
                "phone": "+7 (999) 333-44-55",
                "telegram": "@sofia_data",
                "github": "sofia-data",
            },
            {
                "email": "maks.mobile@tramplin.local",
                "display_name": "Максим Беляев",
                "university": "СПбГУ",
                "faculty": "ПМИ",
                "course": "4 курс",
                "skills": "Swift,SwiftUI,UIKit,Firebase",
                "headline": "iOS Developer",
                "about": "Делаю мобильные приложения под iOS, уделяю внимание качеству кода и пользовательским сценариям. Есть опыт релиза pet-проекта в App Store.",
                "location": "Санкт-Петербург",
                "location_type": "hybrid",
                "experience": "junior",
                "projects": "Трекер привычек для iOS\nМобильный клиент для студенческого сообщества",
                "repos": "github.com/max-belyaev/habit-flow\ngithub.com/max-belyaev/campus-app",
                "phone": "+7 (999) 444-55-66",
                "telegram": "@max_ios",
                "github": "max-belyaev",
            },
            {
                "email": "olga.qa@tramplin.local",
                "display_name": "Ольга Федорова",
                "university": "УрФУ",
                "faculty": "Информационные технологии",
                "course": "выпуск 2024",
                "skills": "QA,Postman,Python,Playwright",
                "headline": "QA Engineer / Automation trainee",
                "about": "Тестирую web-приложения, пишу smoke и regression сценарии. Ищу роль, где смогу расти в автоматизации и качестве процессов.",
                "location": "Екатеринбург",
                "location_type": "remote",
                "experience": "junior",
                "projects": "Набор API smoke-тестов\nАвтотесты для LMS на Playwright",
                "repos": "github.com/olga-fedorova/qa-smoke-suite",
                "phone": "+7 (999) 555-66-77",
                "telegram": "@olga_qa",
                "github": "olga-fedorova",
            },
            {
                "email": "daniil.devops@tramplin.local",
                "display_name": "Даниил Орлов",
                "university": "КФУ",
                "faculty": "Вычислительная математика",
                "course": "4 курс",
                "skills": "Docker,Kubernetes,CI/CD,Linux",
                "headline": "Junior DevOps Engineer",
                "about": "Автоматизирую деплой и окружения, поднимаю monitoring и CI/CD пайплайны. Интересны роли на стыке инфраструктуры и backend.",
                "location": "Казань",
                "location_type": "office",
                "experience": "middle",
                "projects": "CI/CD для микросервисного стенда\nMonitoring stack на Prometheus + Grafana",
                "repos": "github.com/daniil-orlov/devops-stand\ngithub.com/daniil-orlov/k8s-labs",
                "phone": "+7 (999) 666-77-88",
                "telegram": "@daniil_devops",
                "github": "daniil-orlov",
            },
        ]

        seeker_ids: dict[str, int] = {}
        for item in seeker_specs:
            user = db.query(User).filter(User.email == item["email"]).first()
            if not user:
                user = User(
                    email=item["email"],
                    password=hash_password("DemoPass123A"),
                    role="seeker",
                )
                db.add(user)
                db.flush()

            profile = db.query(SeekerProfile).filter(SeekerProfile.user_id == user.id).first()
            if not profile:
                profile = SeekerProfile(
                    user_id=user.id,
                    name=item["display_name"],
                    university=item["university"],
                    faculty=item["faculty"],
                    course=item["course"],
                    skills=item["skills"],
                )
                db.add(profile)

            profile.name = item["display_name"]
            profile.university = item["university"]
            profile.faculty = item["faculty"]
            profile.course = item["course"]
            profile.skills = item["skills"]
            profile.headline = item["headline"]
            profile.about = item["about"]
            profile.location = item["location"]
            profile.location_type = item["location_type"]
            profile.experience = item["experience"]
            profile.projects = item["projects"]
            profile.repos = item["repos"]
            profile.phone = item["phone"]
            profile.telegram = item["telegram"]
            profile.github = item["github"]
            seeker_ids[item["email"]] = user.id

        db.flush()

        opportunities = db.query(Opportunity).order_by(Opportunity.id.asc()).all()
        if not opportunities:
            db.commit()
            return

        demo_applications = [
            ("anna.seeker@hirechat.local", opportunities[0].id),
            ("ivan.seeker@hirechat.local", opportunities[1].id if len(opportunities) > 1 else opportunities[0].id),
            ("sofia.data@tramplin.local", opportunities[0].id),
            ("maks.mobile@tramplin.local", opportunities[2].id if len(opportunities) > 2 else opportunities[0].id),
            ("olga.qa@tramplin.local", opportunities[3].id if len(opportunities) > 3 else opportunities[0].id),
            ("daniil.devops@tramplin.local", opportunities[4].id if len(opportunities) > 4 else opportunities[0].id),
        ]

        for email, opportunity_id in demo_applications:
            seeker_id = seeker_ids.get(email)
            if not seeker_id:
                continue
            existing = (
                db.query(OpportunityApplication)
                .filter(
                    OpportunityApplication.seeker_user_id == seeker_id,
                    OpportunityApplication.opportunity_id == opportunity_id,
                )
                .first()
            )
            if existing:
                continue
            db.add(
                OpportunityApplication(
                    seeker_user_id=seeker_id,
                    opportunity_id=opportunity_id,
                    status="pending",
                )
            )

        db.commit()
    finally:
        db.close()

def split_skills(skills: str) -> list[str]:
    return [item.strip() for item in skills.split(",") if item.strip()]

Base.metadata.create_all(bind=engine)
ensure_sqlite_schema()
bootstrap_admin()
bootstrap_demo_opportunities()
bootstrap_demo_chats()
bootstrap_demo_seekers_and_activity()

app.include_router(registration_router)
app.include_router(login_router)
app.include_router(curator_router)
app.include_router(opportunities_router)
app.include_router(social_router)
app.include_router(applications_router)
app.include_router(chat_router)

app.mount("/static", StaticFiles(directory=FRONTEND_DIR), name="static")

@app.get("/")
def frontend():
    if LANDING_PAGE.exists():
        return FileResponse(LANDING_PAGE)
    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail="Landing page was not found.",
    )

@app.get("/{asset_name}.{extension}")
def frontend_asset(asset_name: str, extension: str):
    requested_name = f"{asset_name}.{extension}"
    resolved_name = LEGACY_FRONTEND_ALIASES.get(requested_name, requested_name)
    asset_path = FRONTEND_DIR / resolved_name

    if asset_path.is_file():
        return FileResponse(asset_path)

    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail="Asset was not found.",
    )

@app.get("/api/health")
def healthcheck():
    return {"message": "Auth API is running."}

@app.get("/me", response_model=UserResponse)
def get_me(user: UserResponse = Depends(get_current_user)):
    return user

@app.get("/seeker/dashboard", response_model=SeekerDashboardResponse)
def seeker_dashboard(
    user: UserResponse = Depends(require_role("seeker")),
    db: Session = Depends(get_db),
):
    profile = db.query(SeekerProfile).filter(SeekerProfile.user_id == user.id).first()
    if not profile:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Seeker profile was not found.",
        )

    skills = split_skills(profile.skills)
    profile_completion = 100 if all(
        [profile.name, profile.university, profile.faculty, profile.course, profile.skills]
    ) else 80

    return SeekerDashboardResponse(
        user=user,
        university=profile.university,
        faculty=profile.faculty,
        course=profile.course,
        headline=profile.headline or "",
        about=profile.about or "",
        location=profile.location or "",
        location_type=profile.location_type or "remote",
        experience=profile.experience or "junior",
        skills=skills,
        projects=[item.strip() for item in (profile.projects or "").splitlines() if item.strip()],
        repos=[item.strip() for item in (profile.repos or "").splitlines() if item.strip()],
        phone=profile.phone or "",
        telegram=profile.telegram or "",
        github=profile.github or "",
        moderation_status=profile.moderation_status or "approved",
        moderation_note=profile.moderation_note or "",
        profile_completion=profile_completion,
        resume_status="Basic resume is completed.",
        applications_count=(
            db.query(OpportunityApplication)
            .filter(OpportunityApplication.seeker_user_id == user.id)
            .count()
        ),
        favorites_count=(
            db.query(FavoriteItem).filter(FavoriteItem.owner_user_id == user.id).count()
        ),
        contacts_count=(
            db.query(SeekerContact).filter(SeekerContact.owner_user_id == user.id).count()
        ),
        recommendations=[
            "Add links to your GitHub and portfolio.",
            "Track new internships and career events.",
            "Clarify your tech stack with comma-separated skills.",
        ],
    )

@app.get("/employer/dashboard", response_model=EmployerDashboardResponse)
def employer_dashboard(
    user: UserResponse = Depends(require_role("employer")),
    db: Session = Depends(get_db),
):
    profile = db.query(EmployerProfile).filter(EmployerProfile.user_id == user.id).first()
    if not profile:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Employer profile was not found.",
        )

    active_count = (
        db.query(Opportunity)
        .filter(Opportunity.owner_id == user.id, Opportunity.status == "active")
        .count()
    )
    draft_count = (
        db.query(Opportunity)
        .filter(Opportunity.owner_id == user.id, Opportunity.status == "draft")
        .count()
    )

    return EmployerDashboardResponse(
        user=user,
        company_name=profile.company_name,
        website=profile.website,
        inn=profile.inn,
        company_email=profile.company_email,
        verification_method=profile.verification_method,
        verification_value=profile.verification_value,
        verification_status=profile.verification_status,
        verification_note=profile.verification_note,
        moderation_status=profile.moderation_status or "approved",
        moderation_note=profile.moderation_note or "",
        active_opportunities=active_count,
        planned_opportunities=draft_count,
        response_count=(
            db.query(OpportunityApplication)
            .join(Opportunity, Opportunity.id == OpportunityApplication.opportunity_id)
            .filter(Opportunity.owner_id == user.id)
            .count()
        ),
        recommendations=[
            "Complete the company description and prepare the first opportunity card.",
            "Check your corporate email and website for faster verification.",
            "After approval you can publish vacancies and mentorship cards.",
        ],
    )

@app.get("/seeker/profile")
def seeker_profile(user: UserResponse = Depends(require_role("seeker"))):
    return {"message": "Seeker profile is available.", "user": user}

@app.put("/seeker/profile")
def update_seeker_profile(
    payload: SeekerProfileUpdateRequest,
    user: UserResponse = Depends(require_role("seeker")),
    db: Session = Depends(get_db),
):
    profile = db.query(SeekerProfile).filter(SeekerProfile.user_id == user.id).first()
    if not profile:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Seeker profile was not found.",
        )

    profile.name = payload.display_name
    profile.university = payload.university
    profile.faculty = payload.faculty
    profile.course = payload.course
    profile.headline = payload.headline
    profile.about = payload.about
    profile.location = payload.location
    profile.location_type = payload.location_type
    profile.experience = payload.experience
    profile.skills = ",".join(payload.skills)
    profile.projects = "\n".join(payload.projects)
    profile.repos = "\n".join(payload.repos)
    profile.phone = payload.phone
    profile.telegram = payload.telegram
    profile.github = payload.github
    db.commit()

    return {"message": "Seeker profile updated."}

@app.get("/employer/profile")
def employer_profile(user: UserResponse = Depends(require_role("employer"))):
    return {"message": "Employer profile is available.", "user": user}

@app.put("/employer/profile")
def update_employer_profile(
    payload: EmployerProfileUpdateRequest,
    user: UserResponse = Depends(require_role("employer")),
    db: Session = Depends(get_db),
):
    profile = db.query(EmployerProfile).filter(EmployerProfile.user_id == user.id).first()
    if not profile:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Employer profile was not found.",
        )

    profile.display_name = payload.display_name
    profile.company_name = payload.company_name
    profile.website = payload.website
    profile.inn = payload.inn
    profile.company_email = payload.company_email
    profile.verification_note = payload.verification_note
    db.commit()

    return {"message": "Employer profile updated."}

@app.get("/settings", response_model=UserSettingsResponse)
def get_user_settings(
    user: UserResponse = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if user.role == "seeker":
        profile = db.query(SeekerProfile).filter(SeekerProfile.user_id == user.id).first()
        if not profile:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Seeker profile was not found.",
            )
        return UserSettingsResponse(
            is_public_profile=bool(profile.is_public_profile),
            is_resume_visible=bool(profile.is_resume_visible),
            is_responses_visible=bool(profile.is_responses_visible),
            is_favorites_visible=bool(profile.is_favorites_visible),
            is_contacts_visible=bool(profile.is_contacts_visible),
            email_notifications_enabled=bool(profile.email_notifications_enabled),
            response_notifications_enabled=bool(profile.response_notifications_enabled),
        )

    if user.role == "employer":
        profile = db.query(EmployerProfile).filter(EmployerProfile.user_id == user.id).first()
        if not profile:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Employer profile was not found.",
            )
        return UserSettingsResponse(
            is_public_profile=bool(profile.is_public_profile),
            is_resume_visible=False,
            is_responses_visible=False,
            is_favorites_visible=False,
            is_contacts_visible=False,
            email_notifications_enabled=bool(profile.email_notifications_enabled),
            response_notifications_enabled=bool(profile.response_notifications_enabled),
        )

    raise HTTPException(
        status_code=status.HTTP_403_FORBIDDEN,
        detail="Settings are unavailable for this role.",
    )

@app.put("/settings", response_model=UserSettingsResponse)
def update_user_settings(
    payload: UserSettingsUpdateRequest,
    user: UserResponse = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if user.role == "seeker":
        profile = db.query(SeekerProfile).filter(SeekerProfile.user_id == user.id).first()
        if not profile:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Seeker profile was not found.",
            )
        profile.is_public_profile = int(payload.is_public_profile)
        profile.is_resume_visible = int(payload.is_resume_visible)
        profile.is_responses_visible = int(payload.is_responses_visible)
        profile.is_favorites_visible = int(payload.is_favorites_visible)
        profile.is_contacts_visible = int(payload.is_contacts_visible)
        profile.email_notifications_enabled = int(payload.email_notifications_enabled)
        profile.response_notifications_enabled = int(payload.response_notifications_enabled)
        db.commit()
        return UserSettingsResponse(
            is_public_profile=bool(profile.is_public_profile),
            is_resume_visible=bool(profile.is_resume_visible),
            is_responses_visible=bool(profile.is_responses_visible),
            is_favorites_visible=bool(profile.is_favorites_visible),
            is_contacts_visible=bool(profile.is_contacts_visible),
            email_notifications_enabled=bool(profile.email_notifications_enabled),
            response_notifications_enabled=bool(profile.response_notifications_enabled),
        )

    if user.role == "employer":
        profile = db.query(EmployerProfile).filter(EmployerProfile.user_id == user.id).first()
        if not profile:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Employer profile was not found.",
            )
        profile.is_public_profile = int(payload.is_public_profile)
        profile.email_notifications_enabled = int(payload.email_notifications_enabled)
        profile.response_notifications_enabled = int(payload.response_notifications_enabled)
        db.commit()
        return UserSettingsResponse(
            is_public_profile=bool(profile.is_public_profile),
            is_resume_visible=False,
            is_responses_visible=False,
            is_favorites_visible=False,
            is_contacts_visible=False,
            email_notifications_enabled=bool(profile.email_notifications_enabled),
            response_notifications_enabled=bool(profile.response_notifications_enabled),
        )

    raise HTTPException(
        status_code=status.HTTP_403_FORBIDDEN,
        detail="Settings are unavailable for this role.",
    )

@app.get("/curator/profile")
def curator_profile(user: UserResponse = Depends(require_role("curator"))):
    return {"message": "Curator profile is available.", "user": user}
