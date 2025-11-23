const themeButton = document.querySelector('.theme-button');
const htmlElement = document.documentElement;
const THEME_STORAGE_KEY = 'app-theme';

// Получить сохранённую тему или использовать светлую по умолчанию
function getSavedTheme() {
    return localStorage.getItem(THEME_STORAGE_KEY) || 'light';
}

// Установить тему
function setTheme(theme) {
    htmlElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_STORAGE_KEY, theme);
    updateThemeButton();
}

// Обновить иконку кнопки в зависимости от темы
function updateThemeButton() {
    const currentTheme = htmlElement.getAttribute('data-theme');
    themeButton.textContent = currentTheme === 'light' ? '🌙' : '☀️';
}

// Переключить тему
function toggleTheme() {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
}

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = getSavedTheme();
    setTheme(savedTheme);
    themeButton.addEventListener('click', toggleTheme);
});
