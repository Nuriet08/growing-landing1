export const STORAGE_KEYS = {
    theme: "theme",
    filters: "filters",
    draft: "draft",
    favorites: "favorites"
};

// Безопасное чтение JSON: если ключа нет (null) или JSON повреждён — вернём запасное значение
export function loadJSON(key, fallback) {
    try {
        return JSON.parse(localStorage.getItem(key) ?? JSON.stringify(fallback));
    } catch (error) {
        console.warn("Повреждённые данные в localStorage, ключ:", key, error.message);
        return fallback;
    }
}

// Безопасная запись: хранилище может быть недоступно (приватный режим, переполнение)
export function saveJSON(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.warn("Не удалось сохранить данные:", key, error.message);
    }
}

// Задание 6: SessionStorage — счётчик загрузок страницы в текущей вкладке
const visits = Number(sessionStorage.getItem("visits") ?? 0) + 1;
sessionStorage.setItem("visits", String(visits));
console.log("Загрузок страницы в этой вкладке:", visits);
const visitCounter = document.querySelector("#visit-counter");
if (visitCounter) {
    visitCounter.textContent = "· Загрузок в этой вкладке: " + visits;
}
