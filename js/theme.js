import { STORAGE_KEYS } from "./storage.js";

export function initTheme() {
const themeBtn = document.querySelector(".theme-toggle");   
console.log(themeBtn);                                      

function updateThemeButton() {
    const isDark = document.body.classList.contains("dark");           
    themeBtn.textContent = isDark ? "☀" : "☾";                        
    themeBtn.setAttribute("aria-label", isDark ? "Включить светлую тему" : "Включить тёмную тему");
    themeBtn.setAttribute("aria-pressed", String(isDark));            
}

// Лаба 14, задание 3: тема сохраняется в localStorage (прежний обработчик заменён)
function applyTheme(isDark) {
    document.body.classList.toggle("dark", isDark);
    updateThemeButton();
}

themeBtn.addEventListener("click", (event) => {            
    console.log(event.type, event.target);                
    const isDark = !document.body.classList.contains("dark");
    applyTheme(isDark);
    try {
        localStorage.setItem(STORAGE_KEYS.theme, isDark ? "dark" : "light");
    } catch (error) {
        console.warn("Не удалось сохранить тему:", error.message);
    }
});

// Восстанавливаем тему при загрузке страницы (если ключа нет — светлая)
let savedTheme = null;
try {
    savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
} catch (error) {
    console.warn("localStorage недоступен:", error.message);
}
applyTheme(savedTheme === "dark");
}
