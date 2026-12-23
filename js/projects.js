import { STORAGE_KEYS, loadJSON, saveJSON } from "./storage.js";

let projects = [];
let category = "all";
let technology = "all";
let sortBy = "default";
let query = "";                       
let limit = 4;
const PAGE_SIZE = 4;

const projectsList = document.querySelector("#projects-list");
const categoryButtons = document.querySelectorAll(".category");
const techSelect = document.querySelector("#tech");
const sortSelect = document.querySelector("#sort");
const countEl = document.querySelector("#count");
const emptyState = document.querySelector("#empty-state");
const showMoreBtn = document.querySelector("#show-more");
const searchInput = document.querySelector("#project-search");   
const clearSearchBtn = document.querySelector("#clear-search");

// Лаба 14, задания 7–8: избранное хранит только ID проектов
let favorites = loadJSON(STORAGE_KEYS.favorites, []);
if (!Array.isArray(favorites)) {
    favorites = [];                                               // защита от испорченных данных
}
favorites = favorites.filter(id => Number.isInteger(id));
let onlyFavorites = false;                                        // режим «показывать только избранное»
const favoritesToggle = document.querySelector("#favorites-toggle");
const favoritesCountEl = document.querySelector("#favorites-count");
const emptyText = document.querySelector("#empty-text");

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);        // удаляем: новый массив без этого ID
    } else {
        favorites.push(id);                                       // добавляем
    }
    saveJSON(STORAGE_KEYS.favorites, favorites);
    updateProjects();
    // карточки перерисованы заново — возвращаем фокус на то же сердечко
    const heart = projectsList.querySelector('[data-project-id="' + id + '"]');
    if (heart) heart.focus();
}

function filterFavorites(list) {
    return onlyFavorites
        ? list.filter(project => favorites.includes(project.id))
        : list;
}

function updateFavoritesCount() {
    favoritesCountEl.textContent = favorites.length;              // считаем ВСЕ избранные ID
}

function createProjectCard(project) {
    const card = document.createElement("article");
    card.classList.add("project-card");

    const image = document.createElement("img");
    image.classList.add("project-image");
    image.src = project.image;
    image.alt = "Превью проекта " + project.title;
    image.loading = "lazy";

    const body = document.createElement("div");
    body.classList.add("project-body");

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const tags = document.createElement("div");
    tags.classList.add("project-tags");
    project.technologies.forEach(tech => {
        const tag = document.createElement("span");
        tag.classList.add("project-tag");
        tag.textContent = tech;
        tags.appendChild(tag);
    });

    const info = document.createElement("div");
    info.classList.add("project-info");

    const rating = document.createElement("span");
    rating.classList.add("project-rating");
    rating.textContent = "★".repeat(project.rating) + "☆".repeat(5 - project.rating);
    rating.setAttribute("aria-label", "Рейтинг: " + project.rating + " из 5");

    const year = document.createElement("span");
    year.textContent = project.year;

    info.appendChild(rating);
    info.appendChild(year);

    body.appendChild(title);
    body.appendChild(description);
    body.appendChild(tags);
    body.appendChild(info);

    card.appendChild(image);
    card.appendChild(body);

    // Лаба 14, задание 7: кнопка-сердечко
    const isFavorite = favorites.includes(project.id);
    const heart = document.createElement("button");
    heart.type = "button";
    heart.classList.add("favorite-btn");
    heart.dataset.projectId = project.id;
    heart.textContent = isFavorite ? "♥" : "♡";
    heart.setAttribute("aria-pressed", String(isFavorite));
    heart.setAttribute("aria-label", "Избранное: " + project.title);
    heart.addEventListener("click", () => toggleFavorite(project.id));
    card.appendChild(heart);

    return card;
}

function renderProjects(list, limit = 4) {
    projectsList.textContent = "";    
    list.slice(0, limit).forEach(project => {
        projectsList.appendChild(createProjectCard(project));
    });
}

function searchProjects(list, query = "") {
    query = query.trim().toLowerCase();            
    return list.filter(project =>
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.technologies.some(tech => tech.toLowerCase().includes(query))
    );                                             
}

function filterProjects(list, category = "all") {
    if (category === "all") {
        return list;
    }
    return list.filter(project => project.category === category);
}

function filterByTechnology(list, technology = "all") {
    if (technology === "all") {
        return list;
    }
    return list.filter(project => project.technologies.includes(technology));
}

function sortProjects(list, sortBy = "default") {
    const copy = [...list];                        
    if (sortBy === "title-asc") {
        copy.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "title-desc") {
        copy.sort((a, b) => b.title.localeCompare(a.title));
    } else if (sortBy === "rating") {
        copy.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "year") {
        copy.sort((a, b) => b.year - a.year);
    }
    return copy;                                
}

function updateCounter(count) {
    const shown = Math.min(count, limit);
    countEl.textContent =
        "Найдено: " + count + " из " + projects.length + " • Показано: " + shown;
}

function updateEmptyState(list) {
    emptyState.classList.toggle("hidden", list.length > 0);        
    showMoreBtn.classList.toggle("hidden", limit >= list.length);  
    // Лаба 14: отдельный текст, если в избранном ещё ничего нет
    emptyText.textContent = onlyFavorites && favorites.length === 0
        ? "В избранном пока ничего нет. Нажмите ♡ на карточке проекта."
        : "По вашему запросу и выбранным фильтрам проектов нет. Измените поиск или фильтры.";
}

function updateProjects() {
    let result = searchProjects(projects, query);         
    result = filterProjects(result, category);       
    result = filterByTechnology(result, technology);       
    result = filterFavorites(result);                      // Лаба 14: фильтр «Избранное» — до подсчёта и рендера
    result = sortProjects(result, sortBy);                
    renderProjects(result, limit);                        
    updateCounter(result.length);                       
    updateEmptyState(result);                              
    updateFavoritesCount();
}

// Лаба 14, задание 4: category, technology и sortBy хранятся одним JSON-объектом
function saveFilters() {
    saveJSON(STORAGE_KEYS.filters, { category, technology, sortBy });
}

function syncCategoryButtons() {
    categoryButtons.forEach(item => {
        const isActive = item.dataset.category === category;
        item.classList.toggle("active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
    });
}

function showMore() {
    limit = limit + PAGE_SIZE;
    updateProjects();
}

categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        category = button.dataset.category;               
        limit = PAGE_SIZE;                             
        categoryButtons.forEach(item => {
            const isActive = item === button;
            item.classList.toggle("active", isActive);
            item.setAttribute("aria-pressed", String(isActive));
        });
        saveFilters();
        updateProjects();
    });
});

techSelect.addEventListener("change", () => {
    technology = techSelect.value;
    limit = PAGE_SIZE;
    saveFilters();
    updateProjects();
});

sortSelect.addEventListener("change", () => {
    sortBy = sortSelect.value;
    limit = PAGE_SIZE;
    saveFilters();
    updateProjects();
});

showMoreBtn.addEventListener("click", showMore);

// Лаба 14, задание 11: Debounce. Rest (...args) собирает аргументы в массив,
// Spread (...args) передаёт их в исходную функцию. Таймер хранится в замыкании.
function debounce(fn, delay = 300) {
    let timerId;
    const run = (...args) => {
        clearTimeout(timerId);                                    // отменяем прошлый запуск
        timerId = setTimeout(() => fn(...args), delay);
    };
    run.cancel = () => clearTimeout(timerId);                     // отмена отложенного запуска
    return run;
}

const delayedUpdate = debounce(updateProjects, 300);              // создаём ОДИН раз, а не при каждом input

// Прежний обработчик input заменён: query меняется сразу, откладывается только рендер
searchInput.addEventListener("input", () => {
    query = searchInput.value;
    limit = PAGE_SIZE;
    if (query.trim() === "") {
        delayedUpdate.cancel();                                   // поле очищено — обновляем сразу
        updateProjects();
    } else {
        delayedUpdate();
    }
});

clearSearchBtn.addEventListener("click", () => {
    delayedUpdate.cancel();                                       // не даём старому таймеру перерисовать список
    searchInput.value = "";
    query = "";
    limit = PAGE_SIZE;
    updateProjects();
    searchInput.focus();
});

// Лаба 14: кнопка «Избранное» — режим показа только избранных проектов
favoritesToggle.addEventListener("click", () => {
    onlyFavorites = !onlyFavorites;
    favoritesToggle.classList.toggle("active", onlyFavorites);
    favoritesToggle.setAttribute("aria-pressed", String(onlyFavorites));
    limit = PAGE_SIZE;                                            // при смене режима сбрасываем limit до 4
    updateProjects();
});

// Лаба 14, задание 4: восстанавливаем фильтры до первого рендера и проверяем значения
const savedFilters = loadJSON(STORAGE_KEYS.filters, {});
const allowedCategories = [...categoryButtons].map(button => button.dataset.category);
const allowedTechnologies = [...techSelect.options].map(option => option.value);
const allowedSorts = [...sortSelect.options].map(option => option.value);

if (allowedCategories.includes(savedFilters.category)) category = savedFilters.category;
if (allowedTechnologies.includes(savedFilters.technology)) technology = savedFilters.technology;
if (allowedSorts.includes(savedFilters.sortBy)) sortBy = savedFilters.sortBy;

syncCategoryButtons();                                            // активная кнопка категории
techSelect.value = technology;                                    // значения select совпадают со State
sortSelect.value = sortBy;
query = searchInput.value;                                        // браузер мог сам вернуть текст в поиск после F5


export function setProjects(list) {
    projects = list;
    updateProjects();
}
