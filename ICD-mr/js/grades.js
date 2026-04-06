if (localStorage.getItem('userRole') !== 'student') {
    window.location.href = 'index.html';
}

const TYPE_LABELS = {
    lab:      'Лаб. работа',
    project:  'Проект',
    test:     'Тест',
    exam:     'Экзамен',
    homework: 'Домашнее задание',
    midterm:  'Промежуточный'
};

const SHORT_MONTHS = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];

function fmtGpa(v) {
    return Number.isInteger(v) ? v + ',0' : v.toString().replace('.', ',');
}

function fmtDate(iso) {
    const parts = iso.split('-');
    return parts[2] + ' ' + SHORT_MONTHS[parseInt(parts[1]) - 1] + ' ' + parts[0];
}

function scoreColor(score) {
    if (score >= 85) return 'var(--color-success)';
    if (score >= 70) return 'var(--blue)';
    if (score >= 55) return 'var(--color-warning)';
    return 'var(--color-danger)';
}

function gradeBadgeClass(letter) {
    if (letter[0] === 'A') return 'excellent';
    if (letter[0] === 'B') return 'good';
    if (letter[0] === 'C') return 'satisfactory';
    return 'unsatisfactory';
}

function avgGpa(grades) {
    if (!grades.length) return 0;
    const sum = grades.reduce((acc, g) => acc + getGradeDetails(g.score).gpa, 0);
    return Math.round(sum / grades.length * 100) / 100;
}

function renderStats(grades) {
    const totalScore = grades.reduce((a, g) => a + g.score, 0);
    const avg = Math.round(totalScore / grades.length);
    const gpa = avgGpa(grades);
    const details = getGradeDetails(avg);

    document.getElementById('overallGpa').textContent = fmtGpa(gpa);
    const badge = document.getElementById('gpaLetterBadge');
    badge.textContent = details.letter;
    badge.className = 'grade-badge ' + gradeBadgeClass(details.letter);

    document.getElementById('avgScore').textContent = avg;
    const fill = document.getElementById('avgScoreFill');
    fill.style.width = avg + '%';
    fill.style.background = scoreColor(avg);

    document.getElementById('totalGrades').textContent = grades.length;

    const bySubject = {};
    grades.forEach(g => {
        if (!bySubject[g.subject]) bySubject[g.subject] = [];
        bySubject[g.subject].push(g.score);
    });
    let bestSubj = '';
    let bestAvg = 0;
    Object.entries(bySubject).forEach(([subj, scores]) => {
        const a = scores.reduce((x, y) => x + y, 0) / scores.length;
        if (a > bestAvg) { bestAvg = a; bestSubj = subj; }
    });
    document.getElementById('bestSubject').textContent = DB.subjectShort(bestSubj);
    document.getElementById('bestSubjectScore').textContent = 'Ср. балл: ' + Math.round(bestAvg);
}

function renderTable(grades) {
    const tbody = document.getElementById('gradesTableBody');
    if (!grades.length) {
        tbody.innerHTML = '<tr><td colspan="8" class="table-empty">Нет оценок по выбранным фильтрам</td></tr>';
        return;
    }
    const sorted = [...grades].sort((a, b) => b.date.localeCompare(a.date));
    tbody.innerHTML = sorted.map(g => {
        const d = getGradeDetails(g.score);
        const color = scoreColor(g.score);
        return `<tr>
            <td><span class="subject-tag">${DB.subjectShort(g.subject)}</span></td>
            <td class="assignment-cell">${g.title}</td>
            <td><span class="type-tag">${TYPE_LABELS[g.type] || g.type}</span></td>
            <td class="date-cell">${fmtDate(g.date)}</td>
            <td>
                <div class="score-cell">
                    <span class="score-value">${g.score}</span>
                    <div class="score-bar"><div class="score-fill" style="width:${g.score}%;background:${color}"></div></div>
                </div>
            </td>
            <td><span class="grade-badge ${gradeBadgeClass(d.letter)}">${d.letter}</span></td>
            <td class="gpa-cell">${fmtGpa(d.gpa)}</td>
            <td class="trad-cell">${d.trad}</td>
        </tr>`;
    }).join('');
}

function renderSubjectCards(grades) {
    const bySubject = {};
    grades.forEach(g => {
        if (!bySubject[g.subject]) bySubject[g.subject] = [];
        bySubject[g.subject].push(g);
    });

    const sortedSubjects = Object.entries(bySubject).sort((a, b) => {
        const avgA = a[1].reduce((s, g) => s + g.score, 0) / a[1].length;
        const avgB = b[1].reduce((s, g) => s + g.score, 0) / b[1].length;
        return avgB - avgA;
    });

    document.getElementById('subjectsGrid').innerHTML = sortedSubjects.map(([subj, sg]) => {
        const avg = Math.round(sg.reduce((a, g) => a + g.score, 0) / sg.length);
        const d = getGradeDetails(avg);
        const gpa = avgGpa(sg);
        const color = scoreColor(avg);
        return `<div class="subject-card">
            <div class="subject-card-header">
                <div class="subject-card-name">${DB.subjectName(subj)}</div>
                <span class="grade-badge ${gradeBadgeClass(d.letter)}">${d.letter}</span>
            </div>
            <div class="subject-card-score">${avg}<span class="score-max">/100</span></div>
            <div class="subject-progress-bar">
                <div class="subject-progress-fill" style="width:${avg}%;background:${color}"></div>
            </div>
            <div class="subject-card-footer">
                <span>GPA: ${fmtGpa(gpa)}</span>
                <span>${sg.length} оценок</span>
            </div>
        </div>`;
    }).join('');
}

function updateCount(filtered) {
    document.getElementById('gradesCount').textContent = filtered.length + ' ' + pluralGrades(filtered.length);
}

function pluralGrades(n) {
    if (n % 100 >= 11 && n % 100 <= 19) return 'записей';
    const r = n % 10;
    if (r === 1) return 'запись';
    if (r >= 2 && r <= 4) return 'записи';
    return 'записей';
}

function initFilters(grades) {
    const subjectFilter = document.getElementById('subjectFilter');
    const typeFilter = document.getElementById('typeFilter');

    const subjects = [...new Set(grades.map(g => g.subject))];
    subjects.forEach(s => {
        const opt = document.createElement('option');
        opt.value = s;
        opt.textContent = DB.subjectName(s);
        subjectFilter.appendChild(opt);
    });

    function applyFilters() {
        const subj = subjectFilter.value;
        const type = typeFilter.value;
        let filtered = grades;
        if (subj) filtered = filtered.filter(g => g.subject === subj);
        if (type) filtered = filtered.filter(g => g.type === type);
        updateCount(filtered);
        renderTable(filtered);
    }

    subjectFilter.addEventListener('change', applyFilters);
    typeFilter.addEventListener('change', applyFilters);
}

const grades = DB.studentGrades;
renderStats(grades);
renderTable(grades);
renderSubjectCards(grades);
updateCount(grades);
initFilters(grades);
