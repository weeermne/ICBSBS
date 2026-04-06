const DB = {
    auth: {
        student: {
            logins: ['student2024', '+77001234567'],
            password: 'TestPass123!',
            avatar: '../assets/avatars/avatar-student.svg'
        },
        teacher: {
            logins: ['teacher2024', 'teacher@icb.kz'],
            password: 'TeacherPass123!',
            avatar: '../assets/avatars/avatar-teacher.svg'
        }
    },

    subjects: {
        web:    { name: 'Web-программирование',          short: 'Web-прог.' },
        cloud:  { name: 'Облачные вычисления',            short: 'Облачные' },
        lang:   { name: 'Иностранный язык',               short: 'Иностранный' },
        algo:   { name: 'Алгоритмы и структуры данных',   short: 'Алгоритмы' },
        db:     { name: 'Базы данных',                    short: 'БД' },
        net:    { name: 'Компьютерные сети',              short: 'Сети' },
        sec:    { name: 'Информационная безопасность',    short: 'Инфобезопасность' },
        mobile: { name: 'Мобильная разработка',           short: 'Мобильная' },
        devops: { name: 'DevOps и CI/CD',                 short: 'DevOps' },
        ml:     { name: 'Машинное обучение',              short: 'МО' },
        os:     { name: 'Операционные системы',           short: 'ОС' }
    },

    subjectName: function (key) { return this.subjects[key] ? this.subjects[key].name  : key; },
    subjectShort: function (key) { return this.subjects[key] ? this.subjects[key].short : key; },

    teachers: [
        {
            id: 1,
            name: 'Ахметов Берик Сейткалиевич',
            subjects: ['web'],
            email: 'akhmetov@icb.kz',
            platforms: ['whatsapp'],
            avatar: '../assets/avatars/teacher-1.svg'
        },
        {
            id: 4,
            name: 'Байжанова Гульнар Ермековна',
            subjects: ['web', 'cloud'],
            email: 'baijanova@icb.kz',
            platforms: ['whatsapp', 'teams', 'zoom'],
            avatar: '../assets/avatars/teacher-4.svg'
        },
        {
            id: 2,
            name: 'Нурланова Айгерим Маратовна',
            subjects: ['cloud', 'web'],
            email: null,
            platforms: ['zoom', 'teams'],
            avatar: '../assets/avatars/teacher-2.svg'
        },
        {
            id: 3,
            name: 'Сейтжанов Данияр Асылбекович',
            subjects: ['lang'],
            email: null,
            platforms: ['whatsapp', 'zoom'],
            avatar: '../assets/avatars/teacher-3.svg'
        }
    ],

    reservedSlots: (function () {
        const fmt = function (d) {
            return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
        };
        const d1 = new Date(); d1.setDate(d1.getDate() + 1);
        const d2 = new Date(); d2.setDate(d2.getDate() + 2);
        return [
            { teacherId: 1, date: fmt(d1), hour: 10 },
            { teacherId: 2, date: fmt(d1), hour: 9  },
            { teacherId: 2, date: fmt(d2), hour: 14 },
            { teacherId: 3, date: fmt(d1), hour: 13 },
            { teacherId: 4, date: fmt(d2), hour: 15 }
        ];
    })(),

    students: [
        {
            id: 1,
            name: 'Иванов Иван Иванович',
            group: 'Группа 1',
            course: 2,
            email: 'ivanov@student.kz',
            phone: '+77001234567',
            grades: [
                { id: 1, subject: 'web',   value: 5, type: 'exam',     date: '2025-09-10', comment: 'Отличная работа' },
                {        subject: 'cloud', value: 4, type: 'test',     date: '2025-09-12', comment: '' }
            ],
            attendance: 85,
            attendanceRecords: {}
        },
        {
            id: 2,
            name: 'Петров Петр Петрович',
            group: 'Группа 1',
            course: 2,
            email: 'petrov@student.kz',
            phone: '+77001234568',
            grades: [
                { subject: 'web',   value: 4, type: 'exam', date: '2025-09-10', comment: '' },
                { subject: 'cloud', value: 5, type: 'test', date: '2025-09-12', comment: 'Превосходно' }
            ],
            attendance: 92,
            attendanceRecords: {}
        },
        {
            id: 3,
            name: 'Сидоров Сидор Сидорович',
            group: 'Группа 2',
            course: 1,
            email: 'sidorov@student.kz',
            phone: '+77001234569',
            grades: [
                { subject: 'lang', value: 3, type: 'exam', date: '2025-09-11', comment: 'Требуется улучшение' }
            ],
            attendance: 70,
            attendanceRecords: {}
        },
        {
            id: 4,
            name: 'Козлова Анна Сергеевна',
            group: 'Группа 1',
            course: 2,
            email: 'kozlova@student.kz',
            phone: '+77001234570',
            grades: [
                { subject: 'web',   value: 5, type: 'homework', date: '2025-09-08', comment: '' },
                { subject: 'cloud', value: 5, type: 'lab',      date: '2025-09-13', comment: '' }
            ],
            attendance: 95,
            attendanceRecords: {}
        },
        {
            id: 5,
            name: 'Смирнов Дмитрий Александрович',
            group: 'Группа 2',
            course: 1,
            email: 'smirnov@student.kz',
            phone: '+77001234571',
            grades: [
                { subject: 'lang', value: 4, type: 'midterm', date: '2025-09-09', comment: '' }
            ],
            attendance: 78,
            attendanceRecords: {}
        }
    ],

    courses: [
        {
            id: 1,
            title: 'Web-программирование',
            group: 'Группа 1',
            subject: 'web',
            semester: 'Осень 2025',
            lessonsPerWeek: 2,
            progress: 0.75,
            nextLesson: '2025-09-15T09:00',
            description: 'Изучение HTML, CSS, JavaScript и базовых принципов фронтенд-разработки.'
        },
        {
            id: 2,
            title: 'Облачные вычисления',
            group: 'Группа 2',
            subject: 'cloud',
            semester: 'Осень 2025',
            lessonsPerWeek: 1,
            progress: 0.4,
            nextLesson: '2025-09-16T11:40',
            description: 'Сервисные модели, деплой и управление ресурсами в AWS/Azure.'
        }
    ],

    assignments: [
        {
            id: 1,
            title: 'Лабораторная работа по Web-программированию',
            subject: 'web',
            dueDate: '2025-09-20',
            submitted: 12,
            total: 15,
            status: 'active'
        },
        {
            id: 2,
            title: 'Домашнее задание по Облачным вычислениям',
            subject: 'cloud',
            dueDate: '2025-09-18',
            submitted: 8,
            total: 15,
            status: 'active'
        }
    ],

    schedule: [
        { id: 1, day: 'Понедельник', start: '09:00', end: '10:30', subject: 'Web-программирование', group: 'Группа 1', room: 'Ауд. 203', type: 'lecture'  },
        { id: 2, day: 'Понедельник', start: '11:00', end: '12:30', subject: 'Облачные вычисления',  group: 'Группа 2', room: 'Ауд. 215', type: 'practice' },
        { id: 3, day: 'Вторник',     start: '10:00', end: '11:30', subject: 'Иностранный язык',     group: 'Группа 1', room: 'Ауд. 101', type: 'practice' },
        { id: 4, day: 'Среда',       start: '09:30', end: '11:00', subject: 'Web-программирование', group: 'Группа 1', room: 'Лаб. 5',   type: 'lab'      },
        { id: 5, day: 'Среда',       start: '12:00', end: '13:30', subject: 'Облачные вычисления',  group: 'Группа 2', room: 'Лаб. 3',   type: 'lab'      },
        { id: 6, day: 'Четверг',     start: '10:00', end: '11:30', subject: 'Web-программирование', group: 'Группа 2', room: 'Ауд. 210', type: 'lecture'  },
        { id: 7, day: 'Пятница',     start: '09:00', end: '10:30', subject: 'Облачные вычисления',  group: 'Группа 1', room: 'Ауд. 205', type: 'practice' }
    ],

    studentSchedule: [
        { time: '8:00 - 9:20',   subject: 'Web-программирование', extra: 'и Интернет технологии' },
        { time: '9:30 - 10:50',  subject: 'Облачные вычисления',  extra: null },
        { time: '11:00 - 12:20', subject: 'Web-программирование', extra: 'и Интернет технологии' },
        { time: '13:00 - 14:20', subject: 'Облачные вычисления',  extra: null },
        { time: '14:50 - 16:10', subject: 'Облачные вычисления',  extra: null }
    ],

    studentGrades: [
        { id:  1, subject: 'web',    title: 'HTML/CSS макет портфолио',                 type: 'lab',      score: 78, date: '2025-09-05' },
        { id:  2, subject: 'web',    title: 'Адаптивный лендинг с CSS Grid',            type: 'project',  score: 85, date: '2025-09-18' },
        { id:  3, subject: 'web',    title: 'Основы JavaScript',                        type: 'test',     score: 92, date: '2025-09-25' },
        { id:  4, subject: 'web',    title: 'REST API с Fetch API',                     type: 'lab',      score: 88, date: '2025-10-08' },
        { id:  5, subject: 'web',    title: 'SPA на Vanilla JS',                        type: 'project',  score: 74, date: '2025-10-22' },
        { id:  6, subject: 'web',    title: 'Промежуточный контроль',                   type: 'midterm',  score: 91, date: '2025-11-01' },
        { id:  7, subject: 'web',    title: 'Webpack и сборка проекта',                 type: 'lab',      score: 82, date: '2025-11-14' },
        { id:  8, subject: 'web',    title: 'Оптимизация производительности',           type: 'homework', score: 95, date: '2025-11-28' },
        { id:  9, subject: 'algo',   title: 'Реализация алгоритмов сортировки',         type: 'lab',      score: 89, date: '2025-09-10' },
        { id: 10, subject: 'algo',   title: 'Анализ временной сложности',               type: 'test',     score: 72, date: '2025-09-24' },
        { id: 11, subject: 'algo',   title: 'Двоичное дерево поиска BST',               type: 'project',  score: 93, date: '2025-10-10' },
        { id: 12, subject: 'algo',   title: 'Алгоритмы на графах (Дейкстра)',           type: 'lab',      score: 77, date: '2025-10-25' },
        { id: 13, subject: 'algo',   title: 'Хэш-таблицы и хэш-функции',               type: 'test',     score: 85, date: '2025-11-05' },
        { id: 14, subject: 'algo',   title: 'Промежуточный контроль',                   type: 'midterm',  score: 68, date: '2025-11-12' },
        { id: 15, subject: 'algo',   title: 'Динамическое программирование',            type: 'project',  score: 90, date: '2025-11-30' },
        { id: 16, subject: 'db',     title: 'Проектирование ER-диаграммы',              type: 'lab',      score: 87, date: '2025-09-12' },
        { id: 17, subject: 'db',     title: 'Сложные SQL-запросы',                      type: 'test',     score: 79, date: '2025-09-26' },
        { id: 18, subject: 'db',     title: 'Нормализация БД до 3НФ',                   type: 'project',  score: 91, date: '2025-10-12' },
        { id: 19, subject: 'db',     title: 'Транзакции и уровни изоляции ACID',        type: 'lab',      score: 83, date: '2025-10-28' },
        { id: 20, subject: 'db',     title: 'Итоговый тест по SQL',                     type: 'exam',     score: 76, date: '2025-11-08' },
        { id: 21, subject: 'db',     title: 'CRUD API на MongoDB',                      type: 'project',  score: 88, date: '2025-12-01' },
        { id: 22, subject: 'net',    title: 'Конфигурация TCP/IP стека',                type: 'lab',      score: 73, date: '2025-09-15' },
        { id: 23, subject: 'net',    title: 'Модель OSI и TCP/IP',                      type: 'test',     score: 81, date: '2025-09-29' },
        { id: 24, subject: 'net',    title: 'Анализ трафика в Wireshark',               type: 'project',  score: 69, date: '2025-10-15' },
        { id: 25, subject: 'net',    title: 'DNS, HTTP и HTTPS протоколы',              type: 'lab',      score: 85, date: '2025-10-30' },
        { id: 26, subject: 'net',    title: 'Маршрутизация и подсети',                  type: 'midterm',  score: 77, date: '2025-11-15' },
        { id: 27, subject: 'sec',    title: 'Симметричное шифрование AES',              type: 'lab',      score: 94, date: '2025-09-08' },
        { id: 28, subject: 'sec',    title: 'Основы криптографии и RSA',                type: 'test',     score: 88, date: '2025-09-22' },
        { id: 29, subject: 'sec',    title: 'JWT и OAuth 2.0 аутентификация',           type: 'project',  score: 96, date: '2025-10-06' },
        { id: 30, subject: 'sec',    title: 'XSS, CSRF и SQL-инъекции',                type: 'lab',      score: 71, date: '2025-10-20' },
        { id: 31, subject: 'sec',    title: 'Двухфакторная аутентификация',             type: 'test',     score: 83, date: '2025-11-03' },
        { id: 32, subject: 'sec',    title: 'Аудит безопасности веб-приложения',        type: 'project',  score: 79, date: '2025-11-25' },
        { id: 33, subject: 'mobile', title: 'React Native: базовые компоненты',         type: 'lab',      score: 86, date: '2025-09-17' },
        { id: 34, subject: 'mobile', title: 'Мобильный UI с навигацией',                type: 'project',  score: 80, date: '2025-10-01' },
        { id: 35, subject: 'mobile', title: 'Flutter vs React Native: сравнение',       type: 'test',     score: 75, date: '2025-10-17' },
        { id: 36, subject: 'mobile', title: 'Push-уведомления и фоновые задачи',        type: 'lab',      score: 92, date: '2025-11-04' },
        { id: 37, subject: 'mobile', title: 'Публикация приложения в App Store',        type: 'project',  score: 67, date: '2025-12-03' },
        { id: 38, subject: 'devops', title: 'Docker: контейнеризация приложения',       type: 'lab',      score: 88, date: '2025-09-20' },
        { id: 39, subject: 'devops', title: 'CI/CD пайплайн в GitHub Actions',          type: 'project',  score: 82, date: '2025-10-04' },
        { id: 40, subject: 'devops', title: 'Kubernetes: основные концепции',           type: 'test',     score: 71, date: '2025-10-19' },
        { id: 41, subject: 'devops', title: 'Мониторинг с Prometheus и Grafana',        type: 'lab',      score: 78, date: '2025-11-10' },
        { id: 42, subject: 'ml',     title: 'Линейная и логистическая регрессия',       type: 'lab',      score: 84, date: '2025-09-23' },
        { id: 43, subject: 'ml',     title: 'Классификация изображений CNN',            type: 'project',  score: 79, date: '2025-10-07' },
        { id: 44, subject: 'ml',     title: 'Нейронные сети и backpropagation',         type: 'test',     score: 63, date: '2025-10-21' },
        { id: 45, subject: 'ml',     title: 'Обработка данных: Pandas и NumPy',         type: 'lab',      score: 91, date: '2025-11-06' },
        { id: 46, subject: 'cloud',  title: 'AWS: S3, EC2 и настройка IAM',            type: 'lab',      score: 85, date: '2025-09-16' },
        { id: 47, subject: 'cloud',  title: 'Деплой веб-приложения в Azure',           type: 'project',  score: 78, date: '2025-09-30' },
        { id: 48, subject: 'cloud',  title: 'Сервисные модели IaaS/PaaS/SaaS',         type: 'test',     score: 88, date: '2025-10-14' },
        { id: 49, subject: 'cloud',  title: 'Terraform: инфраструктура как код',        type: 'lab',      score: 72, date: '2025-10-27' },
        { id: 50, subject: 'cloud',  title: 'Промежуточный контроль',                   type: 'midterm',  score: 81, date: '2025-11-11' },
        { id: 51, subject: 'os',     title: 'Управление процессами и потоками',         type: 'lab',      score: 83, date: '2025-09-19' },
        { id: 52, subject: 'os',     title: 'Файловые системы и права доступа',         type: 'test',     score: 76, date: '2025-10-03' },
        { id: 53, subject: 'os',     title: 'Написание модуля ядра Linux',              type: 'project',  score: 58, date: '2025-10-18' },
        { id: 54, subject: 'os',     title: 'Виртуализация и контейнеры',               type: 'lab',      score: 87, date: '2025-11-07' }
    ],

    studentTasks: [
        {
            date: '16 сентября',
            title: 'Написать статью',
            description: 'Тема: Как выбрать стек для веб-разработки от HTML и CSS до React и Node.js',
            difficulty: [40, 30, 30]
        },
        {
            date: '17 сентября',
            title: 'Написать статью',
            description: 'Тема: Секретные методы защиты от взлома: JWT, OAuth2 и управление сессиями',
            difficulty: [30, 40, 30]
        },
        {
            date: '18 сентября',
            title: 'Написать статью',
            description: 'Тема: Секретные методы защиты от взлома: JWT, OAuth2 и управление сессиями',
            difficulty: [25, 35, 40]
        }
    ]
};

function getGradeDetails(score) {
    if (score >= 95) return { letter: 'A',  gpa: 4.0,  trad: 'Отлично' };
    if (score >= 90) return { letter: 'A-', gpa: 3.67, trad: 'Отлично' };
    if (score >= 85) return { letter: 'B+', gpa: 3.33, trad: 'Хорошо' };
    if (score >= 80) return { letter: 'B',  gpa: 3.0,  trad: 'Хорошо' };
    if (score >= 75) return { letter: 'B-', gpa: 2.67, trad: 'Хорошо' };
    if (score >= 70) return { letter: 'C+', gpa: 2.33, trad: 'Хорошо' };
    if (score >= 65) return { letter: 'C',  gpa: 2.0,  trad: 'Удовлетворительно' };
    if (score >= 60) return { letter: 'C-', gpa: 1.67, trad: 'Удовлетворительно' };
    if (score >= 55) return { letter: 'D+', gpa: 1.33, trad: 'Удовлетворительно' };
    if (score >= 50) return { letter: 'D',  gpa: 1.0,  trad: 'Удовлетворительно' };
    return               { letter: 'F',  gpa: 0,    trad: 'Неудовлетворительно' };
}
