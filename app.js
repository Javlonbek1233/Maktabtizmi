// app.js - Qo'shimcha funksiyalar va ishlovlar

// Sayt yuklanganda
document.addEventListener('DOMContentLoaded', function() {
    console.log('O\'quvchilar Reyting Tizimi yuklandi');
    
    // Tizim versiyasini ko'rsatish
    const versionElement = document.querySelector('.version');
    if (versionElement) {
        versionElement.textContent = 'Versiya 1.0.0';
    }
    
    // O'quvchilar qidirish
    const studentSearch = document.getElementById('student-search');
    if (studentSearch) {
        studentSearch.addEventListener('input', function() {
            filterStudents(this.value);
        });
    }
    
    // Tizim sozlamalarini saqlash
    setupSystemSettings();
    
    // Responsivlik uchun oyna o'lchamini kuzatish
    window.addEventListener('resize', handleResize);
    handleResize();
});

// O'quvchilarni filtrlash
function filterStudents(searchTerm) {
    const rows = document.querySelectorAll('#students-table-body tr');
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        if (text.includes(searchTerm.toLowerCase())) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

// Tizim sozlamalarini sozlash
function setupSystemSettings() {
    // Avtomatik saqlash
    const autoSaveCheckbox = document.getElementById('auto-save');
    if (autoSaveCheckbox) {
        autoSaveCheckbox.addEventListener('change', function() {
            saveSystemSetting('autoSave', this.checked);
        });
    }
    
    // Bildirishnomalar
    const notificationsCheckbox = document.getElementById('notifications');
    if (notificationsCheckbox) {
        notificationsCheckbox.addEventListener('change', function() {
            saveSystemSetting('notifications', this.checked);
        });
    }
    
    // Til
    const languageSelect = document.getElementById('language-select');
    if (languageSelect) {
        languageSelect.addEventListener('change', function() {
            saveSystemSetting('language', this.value);
        });
    }
}

// Tizim sozlamasini saqlash
function saveSystemSetting(key, value) {
    const settings = JSON.parse(localStorage.getItem('systemSettings')) || {};
    settings[key] = value;
    localStorage.setItem('systemSettings', JSON.stringify(settings));
    
    // Faollik qo'shish
    addActivity('settings_updated', `${key} sozlamasini yangiladi`);
}

// Responsivlikni boshqarish
function handleResize() {
    const width = window.innerWidth;
    
    // Kichik ekranlarda sidebar menyuni gorizontal qilish
    const sidebar = document.querySelector('.sidebar');
    const navMenu = document.querySelector('.nav-menu');
    
    if (width < 992) {
        if (navMenu && !navMenu.classList.contains('horizontal')) {
            navMenu.classList.add('horizontal');
        }
    } else {
        if (navMenu && navMenu.classList.contains('horizontal')) {
            navMenu.classList.remove('horizontal');
        }
    }
    
    // Kichik ekranlarda statistik kartalarni moslashtirish
    const statsCards = document.querySelector('.stats-cards');
    if (statsCards) {
        if (width < 768) {
            statsCards.style.gridTemplateColumns = '1fr';
        } else if (width < 1200) {
            statsCards.style.gridTemplateColumns = 'repeat(2, 1fr)';
        } else {
            statsCards.style.gridTemplateColumns = 'repeat(auto-fill, minmax(240px, 1fr))';
        }
    }
}

// Vaqtni formatlash
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('uz-UZ', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Vaqtni qisqa formatda ko'rsatish
function formatTime(dateString) {
    const date = new Date(dateString);
    return date.toLocaleTimeString('uz-UZ', {
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Ballarni rangga aylantirish
function getRatingColor(rating) {
    if (rating >= 80) return 'var(--success-color)';
    if (rating >= 60) return 'var(--warning-color)';
    return 'var(--danger-color)';
}

// Progress bar yaratish
function createProgressBar(value, max) {
    const percentage = (value / max) * 100;
    let color = 'var(--success-color)';
    
    if (percentage < 60) color = 'var(--danger-color)';
    else if (percentage < 80) color = 'var(--warning-color)';
    
    return `
        <div class="progress-bar" style="height: 10px; background-color: #eee; border-radius: 5px; overflow: hidden;">
            <div class="progress-fill" style="height: 100%; width: ${percentage}%; background-color: ${color};"></div>
        </div>
    `;
}

// Fayl yuklab olish
function downloadFile(content, fileName, contentType) {
    const a = document.createElement('a');
    const file = new Blob([content], { type: contentType });
    a.href = URL.createObjectURL(file);
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(a.href);
}

// Ma'lumotlarni nusxalash
function copyToClipboard(text) {
    navigator.clipboard.writeText(text)
        .then(() => showNotification('Nusxalandi!', 'success'))
        .catch(() => showNotification('Nusxalashda xatolik!', 'error'));
}

// Tasodifiy rang yaratish
function getRandomColor() {
    const colors = [
        '#3498db', '#2ecc71', '#e74c3c', '#f39c12', '#9b59b6',
        '#1abc9c', '#34495e', '#d35400', '#c0392b', '#16a085'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

// O'quvchi rasmini yaratish
function createStudentAvatar(name, surname) {
    const initials = (name.charAt(0) + surname.charAt(0)).toUpperCase();
    const color = getRandomColor();
    
    return `
        <div style="
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background-color: ${color};
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            font-size: 1rem;
        ">
            ${initials}
        </div>
    `;
}

// O'quvchi qo'shish formasini tozalash
function clearAddStudentForm() {
    document.getElementById('student-name').value = '';
    document.getElementById('student-surname').value = '';
    document.getElementById('student-group').value = '';
    document.getElementById('student-phone').value = '';
    document.getElementById('student-email').value = '';
    document.getElementById('student-notes').value = '';
}

// Fayl yuklashni simulyatsiya qilish
function simulateFileUpload(file, callback) {
    showNotification('Fayl yuklanmoqda...', 'info');
    
    // Simulyatsiya uchun timeout
    setTimeout(() => {
        showNotification('Fayl muvaffaqiyatli yuklandi!', 'success');
        if (callback) callback();
    }, 2000);
}

// O'quvchilar sonini hisoblash
function calculateStudentStats() {
    const students = JSON.parse(localStorage.getItem('students')) || [];
    const ratings = JSON.parse(localStorage.getItem('ratings')) || [];
    
    const total = students.length;
    const rated = [...new Set(ratings.map(r => r.studentId))].length;
    const unrated = total - rated;
    
    return { total, rated, unrated };
}

// Dashboard statistikasini yangilash
function refreshDashboardStats() {
    const stats = calculateStudentStats();
    
    // Statistik kartalarni yangilash
    document.getElementById('total-students-card').textContent = stats.total;
    document.getElementById('rated-students-card').textContent = stats.rated;
    document.getElementById('unrated-students-card').textContent = stats.unrated;
    
    // Sidebar statistikasini yangilash
    document.getElementById('total-students').textContent = stats.total;
    document.getElementById('rated-students').textContent = stats.rated;
}

// O'quvchilar ma'lumotlarini eksport qilish
function exportStudentsData() {
    const students = JSON.parse(localStorage.getItem('students')) || [];
    
    if (students.length === 0) {
        showNotification('Eksport qilish uchun ma\'lumotlar yo\'q', 'error');
        return;
    }
    
    // JSON formatida eksport qilish
    const dataStr = JSON.stringify(students, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `o'quvchilar-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    showNotification('O\'quvchilar ma\'lumotlari eksport qilindi!', 'success');
}

// O'quvchilar ma'lumotlarini import qilish
function importStudentsData(file) {
    const reader = new FileReader();
    
    reader.onload = function(e) {
        try {
            const importedData = JSON.parse(e.target.result);
            
            // Ma'lumotlarni tekshirish
            if (!Array.isArray(importedData)) {
                throw new Error('Noto\'g\'ri format');
            }
            
            // Mavjud ma'lumotlar bilan birlashtirish
            const existingStudents = JSON.parse(localStorage.getItem('students')) || [];
            const updatedStudents = [...existingStudents, ...importedData];
            
            // ID larni qayta belgilash
            updatedStudents.forEach((student, index) => {
                student.id = index + 1;
            });
            
            localStorage.setItem('students', JSON.stringify(updatedStudents));
            
            // UI ni yangilash
            updateStudentsTable();
            refreshDashboardStats();
            
            showNotification(`${importedData.length} ta o'quvchi ma\'lumoti import qilindi!`, 'success');
        } catch (error) {
            showNotification('Import qilishda xatolik! Fayl formati noto\'g\'ri.', 'error');
        }
    };
    
    reader.readAsText(file);
}

// O'quvchi guruhlarini olish
function getStudentGroups() {
    const students = JSON.parse(localStorage.getItem('students')) || [];
    const groups = [...new Set(students.map(s => s.group))].sort();
    return groups;
}

// Guruh bo'yicha statistikani hisoblash
function calculateGroupStats() {
    const students = JSON.parse(localStorage.getItem('students')) || [];
    const ratings = JSON.parse(localStorage.getItem('ratings')) || [];
    
    const groupStats = {};
    
    students.forEach(student => {
        if (!groupStats[student.group]) {
            groupStats[student.group] = {
                total: 0,
                rated: 0,
                averageRating: 0
            };
        }
        
        groupStats[student.group].total++;
    });
    
    // Har bir guruh uchun reytinglarni hisoblash
    Object.keys(groupStats).forEach(group => {
        const groupStudents = students.filter(s => s.group === group);
        const groupStudentIds = groupStudents.map(s => s.id);
        const groupRatings = ratings.filter(r => groupStudentIds.includes(r.studentId));
        
        groupStats[group].rated = [...new Set(groupRatings.map(r => r.studentId))].length;
        
        if (groupRatings.length > 0) {
            const totalRating = groupRatings.reduce((sum, r) => sum + r.total, 0);
            groupStats[group].averageRating = totalRating / groupRatings.length;
        }
    });
    
    return groupStats;
}

// Dashboardda guruh statistikasini ko'rsatish
function displayGroupStats() {
    const groupStats = calculateGroupStats();
    const groupsContainer = document.getElementById('groups-stats');
    
    if (!groupsContainer) return;
    
    groupsContainer.innerHTML = '';
    
    Object.keys(groupStats).forEach(group => {
        const stats = groupStats[group];
        const card = document.createElement('div');
        card.className = 'stat-card';
        card.style.flexDirection = 'column';
        card.style.alignItems = 'flex-start';
        card.style.gap = '10px';
        
        card.innerHTML = `
            <div style="display: flex; justify-content: space-between; width: 100%;">
                <h3 style="margin: 0;">Guruh ${group}</h3>
                <span style="color: var(--accent-color); font-weight: bold;">${stats.averageRating.toFixed(1)}</span>
            </div>
            <div style="display: flex; justify-content: space-between; width: 100%; font-size: 0.9rem;">
                <span>Jami: ${stats.total}</span>
                <span>Baholangan: ${stats.rated}</span>
                <span>Baholanmagan: ${stats.total - stats.rated}</span>
            </div>
            <div style="width: 100%;">
                <div class="progress-bar" style="height: 6px; background-color: #eee; border-radius: 3px; overflow: hidden;">
                    <div class="progress-fill" style="height: 100%; width: ${(stats.rated / stats.total) * 100}%; background-color: var(--accent-color);"></div>
                </div>
            </div>
        `;
        
        groupsContainer.appendChild(card);
    });
}

// Oylik hisobot yaratish
function generateMonthlyReport(month, year) {
    const ratings = JSON.parse(localStorage.getItem('ratings')) || [];
    const students = JSON.parse(localStorage.getItem('students')) || [];
    
    // Berilgan oy va yilga mos reytinglarni filtrlash
    const monthlyRatings = ratings.filter(rating => {
        const date = new Date(rating.date);
        return date.getMonth() + 1 === month && date.getFullYear() === year;
    });
    
    if (monthlyRatings.length === 0) {
        return null;
    }
    
    // Hisobot ma'lumotlarini tayyorlash
    const report = {
        month: month,
        year: year,
        totalRatings: monthlyRatings.length,
        totalStudents: [...new Set(monthlyRatings.map(r => r.studentId))].length,
        averageRating: 0,
        topStudents: [],
        criteriaBreakdown: {}
    };
    
    // O'rtacha reytingni hisoblash
    const totalScore = monthlyRatings.reduce((sum, r) => sum + r.total, 0);
    report.averageRating = totalScore / monthlyRatings.length;
    
    // Eng yaxshi o'quvchilarni aniqlash
    const studentScores = {};
    monthlyRatings.forEach(rating => {
        if (!studentScores[rating.studentId]) {
            studentScores[rating.studentId] = { total: 0, count: 0 };
        }
        studentScores[rating.studentId].total += rating.total;
        studentScores[rating.studentId].count++;
    });
    
    // O'quvchilarni o'rtacha reyting bo'yicha saralash
    const sortedStudents = Object.keys(studentScores)
        .map(studentId => {
            const student = students.find(s => s.id == studentId);
            const avg = studentScores[studentId].total / studentScores[studentId].count;
            return {
                id: studentId,
                name: student ? `${student.name} ${student.surname}` : 'Noma\'lum',
                average: avg
            };
        })
        .sort((a, b) => b.average - a.average)
        .slice(0, 5);
    
    report.topStudents = sortedStudents;
    
    // Mezonlar bo'yicha tahlil
    const criteria = JSON.parse(localStorage.getItem('criteria')) || [];
    criteria.forEach(criterion => {
        report.criteriaBreakdown[criterion.name] = 0;
    });
    
    monthlyRatings.forEach(rating => {
        for (const criterionId in rating.scores) {
            const criterion = criteria.find(c => c.id == criterionId);
            if (criterion) {
                report.criteriaBreakdown[criterion.name] += rating.scores[criterionId];
            }
        }
    });
    
    // O'rtacha qiymatlarni hisoblash
    for (const criterion in report.criteriaBreakdown) {
        report.criteriaBreakdown[criterion] = report.criteriaBreakdown[criterion] / monthlyRatings.length;
    }
    
    return report;
}

// Print rejimi
function enablePrintMode() {
    document.body.classList.add('print-mode');
    window.print();
    document.body.classList.remove('print-mode');
}

// Print rejimi uchun CSS qo'shish
if (!document.querySelector('#print-styles')) {
    const printStyle = document.createElement('style');
    printStyle.id = 'print-styles';
    printStyle.textContent = `
        @media print {
            .print-mode * {
                visibility: visible;
            }
            
            .sidebar, .page-actions, .modal, footer, .logout-btn, .nav-menu {
                display: none !important;
            }
            
            .main-content {
                display: block !important;
            }
            
            .content-area {
                padding: 0 !important;
                overflow: visible !important;
            }
            
            .page {
                display: block !important;
            }
            
            .stat-card, .data-table {
                break-inside: avoid;
            }
            
            h1, h2, h3 {
                break-after: avoid;
            }
        }
    `;
    document.head.appendChild(printStyle);
}

// Saytdan chiqishda eslatma
window.addEventListener('beforeunload', function(e) {
    if (currentUser) {
        // Foydalanuvchi tizimda bo'lsa, chiqishni tasdiqlash
        e.preventDefault();
        e.returnValue = '';
    }
});

// Sayt mavzusi (qorong'u/yonqin)
function toggleTheme() {
    const body = document.body;
    if (body.classList.contains('dark-theme')) {
        body.classList.remove('dark-theme');
        localStorage.setItem('theme', 'light');
    } else {
        body.classList.add('dark-theme');
        localStorage.setItem('theme', 'dark');
    }
}

// Qorong'u mavzu uchun CSS qo'shish
if (!document.querySelector('#dark-theme-styles')) {
    const darkThemeStyle = document.createElement('style');
    darkThemeStyle.id = 'dark-theme-styles';
    darkThemeStyle.textContent = `
        .dark-theme {
            background-color: #121212;
            color: #e0e0e0;
        }
        
        .dark-theme .container {
            background-color: #1e1e1e;
            color: #e0e0e0;
        }
        
        .dark-theme .sidebar {
            background-color: #252525;
            border-right-color: #333;
        }
        
        .dark-theme .stat-card,
        .dark-theme .recent-activity,
        .dark-theme .top-students,
        .dark-theme .rating-criteria,
        .dark-theme .chart-container,
        .dark-theme .detailed-results,
        .dark-theme .help-section,
        .dark-theme .auth-box {
            background-color: #252525;
            color: #e0e0e0;
        }
        
        .dark-theme .data-table {
            background-color: #252525;
            color: #e0e0e0;
        }
        
        .dark-theme .data-table th {
            background-color: #2c3e50;
            color: white;
        }
        
        .dark-theme .data-table tbody tr {
            border-bottom-color: #333;
        }
        
        .dark-theme .form-input,
        .dark-theme .form-select {
            background-color: #333;
            color: #e0e0e0;
            border-color: #444;
        }
        
        .dark-theme .form-input:focus,
        .dark-theme .form-select:focus {
            border-color: var(--secondary-color);
        }
    `;
    document.head.appendChild(darkThemeStyle);
}

// Mavzuni yuklash
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.body.classList.add('dark-theme');
}

// Tizim holatini tekshirish
function checkSystemStatus() {
    const lastCheck = localStorage.getItem('lastSystemCheck');
    const now = new Date().getTime();
    
    // Kuniga bir marta tekshirish
    if (!lastCheck || now - lastCheck > 24 * 60 * 60 * 1000) {
        // Oflayn yoki onlayn holatni tekshirish
        const isOnline = navigator.onLine;
        
        if (!isOnline) {
            showNotification('Siz oflayn rejimdasiz. Ba\'zi funksiyalar cheklangan bo\'lishi mumkin.', 'warning');
        }
        
        localStorage.setItem('lastSystemCheck', now);
    }
}

// Internet ulanishini kuzatish
window.addEventListener('online', function() {
    showNotification('Internetga ulandingiz', 'success');
});

window.addEventListener('offline', function() {
    showNotification('Internet ulanishi uzildi', 'warning');
});

// Dastlabki tekshirish
checkSystemStatus();