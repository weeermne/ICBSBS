if (localStorage.getItem('userRole') !== 'student') {
    window.location.href = 'index.html';
}

const WORK_START = 8;
const WORK_END   = 17;
const BOOK_AHEAD_MS = 2 * 60 * 60 * 1000;

const PLATFORM_META = {
    whatsapp: {
        label: 'WhatsApp',
        icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`
    },
    teams: {
        label: 'MS Teams',
        icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.954 5h-3.986a.974.974 0 00-.967.98v5.564c0 2.49-1.975 4.514-4.407 4.514s-4.407-2.024-4.407-4.514V5.98A.974.974 0 005.22 5H1.046A1.05 1.05 0 000 6.06v5.484C0 15.697 3.406 19 7.553 19a7.44 7.44 0 005.089-2.022A7.512 7.512 0 0014.88 19h5.074A1.05 1.05 0 0021 17.94V6.06A1.05 1.05 0 0019.954 5zm-8.39 5.544V5.98a.974.974 0 00-.967-.98H7.553A7.468 7.468 0 005.22 5.48v5.064c0 1.328 1.03 2.456 2.333 2.456s2.011-1.11 2.011-2.456zm9.373-5.069A2.957 2.957 0 0018 5.475a2.957 2.957 0 00-2.937 2 2.957 2.957 0 002.937 2.956A2.957 2.957 0 0020.937 8a2.957 2.957 0 00-2.937-2.525H18zm0 1.025a1.932 1.932 0 110 3.864 1.932 1.932 0 010-3.864z"/></svg>`
    },
    zoom: {
        label: 'Zoom',
        icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.667 2A4.667 4.667 0 000 6.667v10.666A4.667 4.667 0 004.667 22h10.666A4.667 4.667 0 0020 17.333v-3.327l3.204 2.4A.8.8 0 0024 15.72V8.28a.8.8 0 00-1.296-.626L19.5 10.053V6.667A4.667 4.667 0 0014.833 2z"/></svg>`
    }
};

let selectedTeacher  = null;
let selectedSlotHour = null;
let selectedPlatform = null;
let selectedDateStr  = null;
let dp               = null;

const RU_LOCALE = {
    days: ['Воскресенье','Понедельник','Вторник','Среда','Четверг','Пятница','Суббота'],
    daysShort: ['Вс','Пн','Вт','Ср','Чт','Пт','Сб'],
    daysMin:   ['Вс','Пн','Вт','Ср','Чт','Пт','Сб'],
    months: ['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'],
    monthsShort: ['Янв','Фев','Мар','Апр','Май','Июн','Июл','Авг','Сен','Окт','Ноя','Дек'],
    today: 'Сегодня',
    clear: 'Очистить',
    dateFormat: 'yyyy-MM-dd',
    timeFormat: 'HH:mm',
    firstDay: 1
};

function localDateStr(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

function todayStr() {
    return localDateStr(new Date());
}

function firstBookableDate() {
    const d = new Date();
    if (d.getDay() === 0) d.setDate(d.getDate() + 1);
    return d;
}

function getStoredBookings() {
    return JSON.parse(localStorage.getItem('teacherBookings') || '[]');
}

function saveBooking(booking) {
    const bookings = getStoredBookings();
    bookings.push(booking);
    localStorage.setItem('teacherBookings', JSON.stringify(bookings));
}

function isSlotReserved(teacherId, dateStr, hour) {
    const hardcoded = DB.reservedSlots.some(function (s) {
        return s.teacherId === teacherId && s.date === dateStr && s.hour === hour;
    });
    if (hardcoded) return true;
    return getStoredBookings().some(function (b) {
        return b.teacherId === teacherId && b.date === dateStr && b.hour === hour;
    });
}

function isSlotBookable(dateStr, hour) {
    const slotTime = new Date(dateStr + 'T' + String(hour).padStart(2, '0') + ':00:00');
    return slotTime.getTime() > Date.now() + BOOK_AHEAD_MS;
}

function renderTeachers() {
    const grid = document.getElementById('teachersGrid');
    const sorted = DB.teachers.slice().sort(function (a, b) { return a.name.localeCompare(b.name, 'ru'); });

    grid.innerHTML = sorted.map(function (t) {
        const subjectChips = t.subjects.map(function (s) {
            return `<span class="subject-chip">${DB.subjectName(s)}</span>`;
        }).join('');

        const platformIcons = t.platforms.map(function (p) {
            const meta = PLATFORM_META[p];
            return `<div class="platform-icon-small ${p}" title="${meta.label}">${meta.icon}</div>`;
        }).join('');

        return `
            <div class="teacher-card" data-teacher-id="${t.id}">
                <div class="teacher-avatar">
                    <img src="${t.avatar}" alt="${t.name}">
                </div>
                <div class="teacher-info">
                    <div class="teacher-name">${t.name}</div>
                    <div class="teacher-email">${t.email || ''}</div>
                    <div class="teacher-subjects">${subjectChips}</div>
                    <div class="teacher-platforms">${platformIcons}</div>
                </div>
                <button class="book-btn">Записаться на консультацию</button>
            </div>
        `;
    }).join('');

    grid.addEventListener('click', function (e) {
        const card = e.target.closest('.teacher-card');
        if (!card) return;
        const teacher = DB.teachers.find(function (t) { return t.id === parseInt(card.dataset.teacherId, 10); });
        if (teacher) openBookingModal(teacher);
    });
}

function initDatePicker() {
    const startDate = firstBookableDate();
    selectedDateStr = localDateStr(startDate);

    dp = new AirDatepicker('#calPicker', {
        inline:    true,
        locale:    RU_LOCALE,
        minDate:   new Date(new Date().setHours(0, 0, 0, 0)),
        selectedDates: [startDate],
        onRenderCell: function ({ date, cellType }) {
            if (cellType === 'day' && date.getDay() === 0) {
                return { disabled: true, classes: '-sunday-' };
            }
        },
        onSelect: function ({ date }) {
            if (!date || !selectedTeacher) return;
            selectedDateStr  = localDateStr(date);
            selectedSlotHour = null;
            selectedPlatform = null;
            renderSlots(selectedTeacher, selectedDateStr);
            hidePlatformSection();
            updateConfirmBtn();
        }
    });
}

function openBookingModal(teacher) {
    selectedTeacher  = teacher;
    selectedSlotHour = null;
    selectedPlatform = null;

    const modal = document.getElementById('bookingModal');

    document.getElementById('modalTeacherName').textContent     = teacher.name;
    document.getElementById('modalTeacherSubjects').textContent = teacher.subjects.map(function (s) { return DB.subjectName(s); }).join(', ');
    document.getElementById('modalTeacherAvatar').src           = teacher.avatar;

    if (!dp) {
        initDatePicker();
    } else {
        const start = firstBookableDate();
        selectedDateStr = localDateStr(start);
        dp.selectDate(start, { silent: true });
    }

    renderSlots(teacher, selectedDateStr);
    hidePlatformSection();
    updateConfirmBtn();

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeBookingModal() {
    document.getElementById('bookingModal').classList.remove('active');
    document.body.style.overflow = '';
    selectedTeacher  = null;
    selectedSlotHour = null;
    selectedPlatform = null;
}

function renderSlots(teacher, dateStr) {
    const grid = document.getElementById('slotGrid');
    grid.innerHTML = '';

    for (var hour = WORK_START; hour < WORK_END; hour++) {
        const btn = document.createElement('button');
        btn.className  = 'slot-btn';
        btn.textContent = String(hour).padStart(2, '0') + ':00';
        btn.dataset.hour = hour;

        const reserved  = isSlotReserved(teacher.id, dateStr, hour);
        const bookable  = isSlotBookable(dateStr, hour);

        if (reserved) {
            btn.classList.add('taken');
            btn.disabled = true;
        } else if (!bookable) {
            btn.classList.add('past');
            btn.disabled = true;
        } else {
            btn.addEventListener('click', function () {
                selectedSlotHour = parseInt(btn.dataset.hour, 10);
                selectedPlatform = null;
                grid.querySelectorAll('.slot-btn').forEach(function (b) { b.classList.remove('selected'); });
                btn.classList.add('selected');
                showPlatformSection(teacher.platforms);
                updateConfirmBtn();
            });
        }

        grid.appendChild(btn);
    }
}

function showPlatformSection(platforms) {
    const section = document.getElementById('platformSection');
    const grid    = document.getElementById('platformGrid');
    section.hidden = false;
    section.classList.add('platform-section');

    grid.innerHTML = platforms.map(function (p) {
        const meta = PLATFORM_META[p];
        return `<button class="platform-btn ${p}" data-platform="${p}">${meta.icon}${meta.label}</button>`;
    }).join('');

    grid.querySelectorAll('.platform-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            selectedPlatform = btn.dataset.platform;
            grid.querySelectorAll('.platform-btn').forEach(function (b) { b.classList.remove('selected'); });
            btn.classList.add('selected');
            updateConfirmBtn();
        });
    });
}

function hidePlatformSection() {
    const section = document.getElementById('platformSection');
    section.hidden = true;
}

function updateConfirmBtn() {
    const btn = document.getElementById('confirmBookingBtn');
    btn.disabled = !(selectedSlotHour !== null && selectedPlatform !== null);
}

function confirmBooking() {
    if (!selectedTeacher || selectedSlotHour === null || !selectedPlatform) return;

    const dateStr  = selectedDateStr;
    const booking  = {
        teacherId:   selectedTeacher.id,
        teacherName: selectedTeacher.name,
        date:        dateStr,
        hour:        selectedSlotHour,
        platform:    selectedPlatform
    };

    saveBooking(booking);
    closeBookingModal();

    const dateObj   = new Date(dateStr + 'T12:00:00');
    const dateLabel = dateObj.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });
    const timeLabel = String(selectedSlotHour).padStart(2, '0') + ':00 – ' + String(selectedSlotHour + 1).padStart(2, '0') + ':00';
    const platLabel = PLATFORM_META[selectedPlatform].label;

    showToast(
        'Запись подтверждена!',
        selectedTeacher.name + ' · ' + dateLabel + ', ' + timeLabel + ' · ' + platLabel
    );
}

function showToast(title, detail) {
    const existing = document.getElementById('bookingToast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id        = 'bookingToast';
    toast.className = 'booking-toast';
    toast.innerHTML = `
        <div class="toast-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
        </div>
        <div class="toast-body">
            <div class="toast-title">${title}</div>
            <div class="toast-detail">${detail}</div>
        </div>
    `;
    document.body.appendChild(toast);

    setTimeout(function () {
        toast.classList.add('hiding');
        setTimeout(function () { toast.remove(); }, 320);
    }, 4000);
}

document.getElementById('closeBookingModal').addEventListener('click', closeBookingModal);

document.getElementById('bookingModal').addEventListener('click', function (e) {
    if (e.target === document.getElementById('bookingModal')) closeBookingModal();
});

document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.getElementById('bookingModal').classList.contains('active')) {
        closeBookingModal();
    }
});

document.getElementById('confirmBookingBtn').addEventListener('click', confirmBooking);

renderTeachers();
initMobileMenu();
