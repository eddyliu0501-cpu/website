const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => navMenu.classList.toggle('open'));
}
const darkToggle = document.getElementById('darkToggle');
if (darkToggle) {
    if (localStorage.getItem('darkMode') === 'on') {
        document.body.classList.add('dark-mode');
        darkToggle.textContent = '☀️';
    }
    darkToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        darkToggle.textContent = isDark ? '☀️' : '🌙';
        localStorage.setItem('darkMode', isDark ? 'on' : 'off');
    });
}
console.log('✅ 网站加载成功！');