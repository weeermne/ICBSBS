(function () {
    'use strict';

    function initHeader() {
        const bodyEl    = document.body;
        const THEME_KEY = 'preferredTheme';

        function applyTheme(theme) {
            const isLight = theme === 'light';
            bodyEl.classList.toggle('theme-light', isLight);
            bodyEl.classList.toggle('theme-dark', !isLight);
            document.querySelectorAll('[data-theme-toggle]').forEach(function (b) {
                b.setAttribute('aria-pressed', String(isLight));
            });
            document.querySelectorAll('[data-theme-label]').forEach(function (l) {
                l.textContent = isLight ? 'Тёмная тема' : 'Светлая тема';
            });
        }

        applyTheme(localStorage.getItem(THEME_KEY) || 'dark');

        document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                const next = bodyEl.classList.contains('theme-light') ? 'dark' : 'light';
                applyTheme(next);
                localStorage.setItem(THEME_KEY, next);
            });
        });

        const burgerToggle     = document.getElementById('burgerToggle');
        const overlay          = document.getElementById('mobileMenuOverlay');
        const menuClose        = document.getElementById('mobileMenuClose');
        const headerButtons    = document.getElementById('headerButtons');
        const headerBtnWrapper = document.getElementById('headerButtonsWrapper');
        const mobileActions    = document.getElementById('mobileMenuActions');
        const BP = 768;

        function moveButtons() {
            if (!headerButtons || !mobileActions || !headerBtnWrapper) return;
            if (window.innerWidth <= BP) {
                if (!mobileActions.contains(headerButtons)) mobileActions.appendChild(headerButtons);
            } else if (!headerBtnWrapper.contains(headerButtons)) {
                headerBtnWrapper.appendChild(headerButtons);
                closeMenu();
            }
        }
        function openMenu() {
            moveButtons();
            if (burgerToggle) burgerToggle.setAttribute('aria-expanded', 'true');
            if (overlay) { overlay.classList.add('active'); overlay.setAttribute('aria-hidden', 'false'); }
            bodyEl.classList.add('mobile-menu-open');
        }
        function closeMenu() {
            if (burgerToggle) burgerToggle.setAttribute('aria-expanded', 'false');
            if (overlay) { overlay.classList.remove('active'); overlay.setAttribute('aria-hidden', 'true'); }
            bodyEl.classList.remove('mobile-menu-open');
        }

        if (burgerToggle) burgerToggle.addEventListener('click', function () {
            overlay && overlay.classList.contains('active') ? closeMenu() : openMenu();
        });
        if (menuClose) menuClose.addEventListener('click', closeMenu);
        if (overlay) overlay.addEventListener('click', function (e) {
            if (e.target === overlay) closeMenu();
        });
        window.addEventListener('resize', function () {
            moveButtons();
            if (window.innerWidth > BP) closeMenu();
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && overlay && overlay.classList.contains('active')) closeMenu();
        });
        moveButtons();

        const userProfileEl        = document.getElementById('userProfile');
        const authButtonsEl        = document.querySelector('#headerButtons .auth-buttons');
        const profileNameEl        = document.getElementById('profileName');
        const profileRoleEl        = document.getElementById('profileRole');
        const contextMenu          = document.getElementById('profileContextMenu');
        const logoutBtn            = document.getElementById('logoutBtn');
        const journalMenuLink      = document.getElementById('journalMenuLink');
        const notificationBellEl   = document.getElementById('headerNotificationBtn');
        const notificationBadgeEl  = document.getElementById('headerNotificationBadge');
        const notificationsModalEl = document.getElementById('notificationsModal');
        const closeNotificationsEl = document.getElementById('closeNotifications');
        let _notificationsRenderer = null;

        const ROLE_LABELS = { student: 'Студент', teacher: 'Преподаватель' };

        function resolveJournalHref() {
            return localStorage.getItem('userRole') === 'teacher'
                ? 'teacher-journal.html'
                : 'journal.html';
        }

        function showUserProfile(login) {
            if (authButtonsEl) authButtonsEl.style.display = 'none';
            if (userProfileEl) userProfileEl.style.display = 'flex';
            if (profileNameEl) profileNameEl.textContent = login;
            if (profileRoleEl) profileRoleEl.textContent = ROLE_LABELS[localStorage.getItem('userRole')] || '';
            if (journalMenuLink) journalMenuLink.setAttribute('href', resolveJournalHref());
            if (notificationBellEl && _notificationsRenderer) notificationBellEl.style.display = 'flex';
            localStorage.setItem('isAuthenticated', 'true');
            localStorage.setItem('userLogin', login);
        }

        function hideUserProfile() {
            if (authButtonsEl) authButtonsEl.style.display = 'flex';
            if (userProfileEl) userProfileEl.style.display = 'none';
            if (notificationBellEl) notificationBellEl.style.display = 'none';
            if (contextMenu) contextMenu.classList.remove('active');
            localStorage.removeItem('isAuthenticated');
            localStorage.removeItem('userLogin');
            localStorage.removeItem('userRole');
        }

        function openNotificationsModal() {
            if (_notificationsRenderer) _notificationsRenderer();
            if (notificationsModalEl) notificationsModalEl.classList.add('active');
        }

        function closeNotificationsModal() {
            if (notificationsModalEl) notificationsModalEl.classList.remove('active');
        }

        if (notificationBellEl) {
            notificationBellEl.addEventListener('click', function (e) {
                e.stopPropagation();
                openNotificationsModal();
            });
        }

        if (closeNotificationsEl) {
            closeNotificationsEl.addEventListener('click', closeNotificationsModal);
        }

        if (notificationsModalEl) {
            notificationsModalEl.addEventListener('click', function (e) {
                if (e.target === notificationsModalEl) closeNotificationsModal();
            });
        }

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && notificationsModalEl && notificationsModalEl.classList.contains('active')) {
                closeNotificationsModal();
            }
        });

        window.siteHeader = {
            showUserProfile: showUserProfile,
            hideUserProfile: hideUserProfile,
            updateNotificationBadge: function (count) {
                if (!notificationBadgeEl) return;
                if (count > 0) {
                    notificationBadgeEl.textContent = count > 99 ? '99+' : String(count);
                    notificationBadgeEl.style.display = 'flex';
                } else {
                    notificationBadgeEl.style.display = 'none';
                }
            },
            setNotificationsRenderer: function (fn) {
                _notificationsRenderer = fn;
                if (notificationBellEl && localStorage.getItem('isAuthenticated') === 'true') {
                    notificationBellEl.style.display = 'flex';
                }
            }
        };

        document.dispatchEvent(new CustomEvent('siteHeaderReady'));

        if (localStorage.getItem('isAuthenticated') === 'true') {
            showUserProfile(localStorage.getItem('userLogin') || 'Пользователь');
        }
        function toggleMenu(e) {
            e.preventDefault();
            if (contextMenu) contextMenu.classList.toggle('active');
        }
        if (userProfileEl) {
            userProfileEl.addEventListener('click', toggleMenu);
            userProfileEl.addEventListener('contextmenu', toggleMenu);
        }

        document.addEventListener('click', function (e) {
            if (userProfileEl && !userProfileEl.contains(e.target) &&
                contextMenu && !contextMenu.contains(e.target)) {
                contextMenu.classList.remove('active');
            }
        });

        if (logoutBtn) logoutBtn.addEventListener('click', function () {
            hideUserProfile();
            const path = window.location.pathname;
            const onIndex = path.endsWith('index.html') || path === '/' || path.endsWith('/pages/');
            if (!onIndex) window.location.href = 'index.html';
        });

        if (journalMenuLink) journalMenuLink.addEventListener('click', function (e) {
            if (e.metaKey || e.ctrlKey) return;
            e.preventDefault();
            if (contextMenu) contextMenu.classList.remove('active');
            window.location.href = journalMenuLink.getAttribute('href') || resolveJournalHref();
        });

        const loginBtn = document.querySelector('.btn-login');
        if (loginBtn) loginBtn.addEventListener('click', function () {
            const modal = document.getElementById('authModal');
            if (modal) {
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            } else {
                window.location.href = 'index.html';
            }
        });
    }

    function load() {
        fetch('header.html')
            .then(function (r) { return r.text(); })
            .then(function (html) {
                document.body.insertAdjacentHTML('afterbegin', html);
                initHeader();
            })
            .catch(function (err) {
                console.error('header.js: could not load header.html', err);
            });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', load);
    } else {
        load();
    }
})();
