const ICONS = {
    users:    '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line>',
    file:     '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line>',
    search:   '<circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.35-4.35"></path>',
    grades:   '<line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line>'
};

const STUDENT_SEARCH = {
    journal: { id: null, placeholder: 'Поиск' }
};

const STUDENT_NAV = [
    { href: 'journal.html',          icon: 'file',   label: 'Мой журнал',              page: 'journal' },
    { href: 'grades.html',           icon: 'grades', label: 'Журнал оценок',            page: 'grades' },
    { href: 'contact-teachers.html', icon: 'users',  label: 'Связь с преподавателями', page: 'contact-teachers' }
];

const TEACHER_SEARCH = {
    'teacher-journal': { id: 'teacherSearch', placeholder: 'Поиск' },
    'teacher-students': { id: 'studentSearchInput', placeholder: 'Поиск студентов' }
};

const TEACHER_NAV = [
    { href: 'teacher-journal.html', icon: 'file', label: 'Мой журнал', page: 'teacher-journal' },
    { href: 'teacher-students.html', icon: 'users', label: 'Журнал Студентов', page: 'teacher-students' },
    { href: 'attendance.html', icon: 'calendar', label: 'Посещаемость', page: 'attendance' }
];

const TEACHER_MANAGEMENT = [
    { id: 'coursesBtn', icon: 'file', label: 'Курсы' },
    { id: 'assignmentsBtn', icon: 'file', label: 'Задания' },
    { id: 'scheduleBtn', icon: 'calendar', label: 'Расписание' }
];

function svgIcon(name, cls) {
    const classAttr = cls ? ` class="${cls}"` : '';
    return `<svg${classAttr} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${ICONS[name]}</svg>`;
}

function buildSidebar() {
    const sidebar = document.querySelector('.sidebar');
    if (!sidebar) return;

    const page = document.body.dataset.page;
    const isTeacher = document.body.dataset.role === 'teacher';
    const nav = isTeacher ? TEACHER_NAV : STUDENT_NAV;
    const searchCfg = isTeacher ? (TEACHER_SEARCH[page] || null) : (STUDENT_SEARCH[page] || null);
    const showManagement = isTeacher && page === 'teacher-journal';

    let html = '<nav class="sidebar-nav">';
    for (const item of nav) {
        const active = item.page === page ? ' active' : '';
        html += `<a href="${item.href}" class="nav-item${active}">
            ${svgIcon(item.icon)}
            <span>${item.label}</span>
        </a>`;
    }

    if (showManagement) {
        html += '<div class="nav-section"><div class="nav-section-title">Управление</div>';
        for (const item of TEACHER_MANAGEMENT) {
            html += `<a href="#" class="nav-item" id="${item.id}">
                ${svgIcon(item.icon)}
                <span>${item.label}</span>
            </a>`;
        }
        html += '</div>';
    }

    html += '</nav>';

    let footerHtml = '';
    if (searchCfg) {
        const idAttr = searchCfg.id ? ` id="${searchCfg.id}"` : '';
        footerHtml += `<div class="sidebar-search">
            <input type="text" placeholder="${searchCfg.placeholder}" class="search-input"${idAttr}>
            ${svgIcon('search', 'search-icon')}
        </div>`;
    }
    footerHtml += '<div class="version"><a href="architecture.html">v. 1.1.0.0</a></div>';
    html += `<div class="sidebar-footer">${footerHtml}</div>`;

    sidebar.innerHTML = html;
}

function initMobileMenu() {
    const mobileBurgerBtn = document.getElementById('mobileBurgerBtn');
    const mobileSidebarOverlay = document.getElementById('mobileSidebarOverlay');
    const sidebar = document.querySelector('.sidebar');
    const MOBILE_BREAKPOINT = 768;

    function showMobileMenu() {
        if (sidebar) sidebar.classList.add('open');
        if (mobileSidebarOverlay) {
            mobileSidebarOverlay.style.display = 'block';
            mobileSidebarOverlay.classList.add('show');
        }
        if (mobileBurgerBtn) mobileBurgerBtn.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function hideMobileMenu() {
        if (sidebar) sidebar.classList.remove('open');
        if (mobileSidebarOverlay) {
            mobileSidebarOverlay.classList.remove('show');
            setTimeout(() => { mobileSidebarOverlay.style.display = 'none'; }, 300);
        }
        if (mobileBurgerBtn) mobileBurgerBtn.classList.remove('active');
        document.body.style.overflow = '';
    }

    function updateMobileMenuVisibility() {
        if (window.innerWidth <= MOBILE_BREAKPOINT) {
            if (mobileBurgerBtn) mobileBurgerBtn.style.display = 'flex';
        } else {
            if (mobileBurgerBtn) mobileBurgerBtn.style.display = 'none';
            hideMobileMenu();
        }
    }

    if (mobileBurgerBtn) {
        mobileBurgerBtn.addEventListener('click', () => {
            if (sidebar && sidebar.classList.contains('open')) {
                hideMobileMenu();
            } else {
                showMobileMenu();
            }
        });
    }

    if (mobileSidebarOverlay) {
        mobileSidebarOverlay.addEventListener('click', hideMobileMenu);
    }

    if (sidebar) {
        sidebar.addEventListener('click', (e) => {
            if (e.target.closest('.nav-item') && window.innerWidth <= MOBILE_BREAKPOINT) {
                hideMobileMenu();
            }
        });
    }

    window.addEventListener('resize', updateMobileMenuVisibility);
    updateMobileMenuVisibility();
}

buildSidebar();
initMobileMenu();
