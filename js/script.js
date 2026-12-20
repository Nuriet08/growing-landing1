const developer = {
    name: "Nuriet",
    position: "Junior Web Developer",
    age: 20,
    projectCount: 6,
    monthsLearning: 1,
    isAvailable: true,
    skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"], 
    contacts: {
        email: "namanbekov68@gmail.com",
        phone: "+996999999999",
        city: "Бишкек",}
    
    
};

console.log("Имя: " + developer.name);
console.log("Профессия: " + developer.position);

console.log(typeof developer.name);        // "string"
console.log(typeof developer.age);         // "number"
console.log(typeof developer.projectCount);// "number"
console.log(typeof developer.isAvailable); // "boolean"

console.log("Email: " + developer.contacts.email);
console.log("Телефон: " + developer.contacts.phone);
console.log("Город: " + developer.contacts.city);

console.log(developer["name"]);              // "Nuriet"
console.log(developer["contacts"]["city"]);  // "Бишкек"


console.log("Прежняя профессия: " + developer.position);

developer["position"] = "JavaScript Developer";
developer["projectCount"] = developer["projectCount"] + 2;    
developer["monthsLearning"] = developer["monthsLearning"] + 1;

console.log("Новая профессия: " + developer.position);
console.log("Проектов: " + developer.projectCount);
console.log("Месяцев обучения: " + developer.monthsLearning);

developer.status = "Учусь и работаю";                
developer.contacts["telegram"] = "@Nuri";    

console.log(developer.status);
console.log(developer.contacts.telegram);

console.log("name" in developer);              // true  
console.log("portfolioUrl" in developer);      // false 
console.log("contacts" in developer);          // true 
console.log("email" in developer.contacts);    // true 


developer.middleName = undefined;   
developer.contacts.telegram = null;    

console.log("middleName" in developer);                  // true
console.log(developer.middleName === undefined);         // true
console.log("telegram" in developer.contacts);           // true
console.log(developer.contacts.telegram === null);       // true


developer.tempNote = "временная заметка";
delete developer.tempNote;

console.log("tempNote" in developer);   // false 
console.log(developer.tempNote);        // undefined 

const heroName = document.querySelector("#developer-name");
heroName.textContent = "Привет! Я " + developer.name + " 👋";

const heroPosition = document.querySelector("#developer-position");
heroPosition.textContent = developer.position;

const aboutCity = document.querySelector("#developer-city");
const aboutEmail = document.querySelector("#developer-email");
aboutCity.textContent = "Город: " + developer.contacts.city;
aboutEmail.textContent = "Email: " + developer.contacts.email;


const statProjects = document.querySelector("#stat-projects");
const statExperience = document.querySelector("#stat-experience");
const statSkills = document.querySelector("#stat-skills");
statProjects.textContent = developer.projectCount;
statExperience.textContent = developer.monthsLearning;
statSkills.textContent = developer.skills.length; 

const aboutAvailability = document.querySelector("#developer-availability");
let availabilityText;

if (developer.isAvailable === true) {
    availabilityText = "Открыт к новым проектам";
} else {
    availabilityText = "Сейчас не принимаю проекты";
}

aboutAvailability.textContent = availabilityText;


console.log(developer.skills);
console.log(typeof developer.skills); //typeof [] возвращает "object"

console.log(developer.skills[0]);                          // "HTML"
console.log(developer.skills[2]);                          // "JavaScript"
console.log(developer.skills[developer.skills.length - 1]);// "Figma"

const oldSkill = developer.skills[2];
developer.skills[2] = "TypeScript";
console.log("Было: " + oldSkill);
console.log("Стало: " + developer.skills[2]);
developer.skills[2] = oldSkill; 

const skillsCount = document.querySelector("#skills-count");
skillsCount.textContent = developer.skills.length;   // 5

const newLength = developer.skills.push("React");
console.log("Новая длина: " + newLength);
console.log("Добавлен: " + developer.skills[developer.skills.length - 1]);
skillsCount.textContent = developer.skills.length;   // сейчас 6

const removedSkill = developer.skills.pop();
console.log("Удалён: " + removedSkill);              // "React"
skillsCount.textContent = developer.skills.length;   // снова 5

for (let i = 0; i < developer.skills.length; i++) {
    console.log(i + ": " + developer.skills[i]);      // 0..4
}

let counter = 0;
while (counter < developer.skills.length) {
    console.log("while: " + developer.skills[counter]);
    counter++;                                       // без этого цикл бесконечный
}

for (const skill of developer.skills) {
    console.log("for...of: " + skill);               // навык без индекса
}

developer.services = [
    { icon: "◈", value: "landing", title: "Лендинги", description: "Современные одностраничные сайты с понятной структурой." },
    { icon: "▦", value: "responsive", title: "Адаптивная вёрстка", description: "Аккуратные интерфейсы для телефона, планшета и компьютера." },
    { icon: "⌘", value: "interactive", title: "Интерактивность", description: "Кнопки, формы и динамические элементы — скоро на JavaScript." }
];
console.log(developer.services[0].title);   // "Лендинги"
console.log(developer.services.length);     // 3

developer.services.push({
    icon: "⚙",
    value: "webapp",
    title: "Веб-приложения",
    description: "Разработка интерактивных веб-приложений."
});
console.log(developer.services.length);     // 4

function sayHello() {
    console.log("Привет, Growing Landing!");
}

sayHello();   // 1-е сообщение
sayHello();   // 2-е сообщение

// name — ПАРАМЕТР (имя в объявлении функции).
function greet(name) {
    console.log("Привет, " + name);
}

greet("Айбек");   // "Айбек" — АРГУМЕНТ (значение при вызове)
greet("Алина");   // "Алина" — другой аргумент

function calculateTotal(price, quantity) {
    return price * quantity;
}

const total = calculateTotal(500, 3);
console.log(total);                      // 1500
console.log(calculateTotal(500, 3));     // 1500



function calculateDiscount(price, percent) {
    return price - price * percent / 100;
}

const finalPrice = calculateDiscount(1000, 15);
console.log(finalPrice);                 // 850

function printNumber() {
    console.log(10);          
}

function returnNumber() {
    return 10;                
}

const a = printNumber();      // в консоли появится 10, но a === undefined
const b = returnNumber();     // в консоль ничего не выводится, b === 10
console.log(a);               // undefined
console.log(b);               // 10

function getDeveloperInfo() {
    const info = "Разработчик: " + developer.name;   // info — ЛОКАЛЬНАЯ переменная
    return info;                                   
}

console.log(getDeveloperInfo());

const getProjectCount = function () {
    return developer.projectCount;
};

console.log(getProjectCount());   

const getExperience = () => developer.monthsLearning;  

console.log(getExperience());


// Function Declaration можно вызвать ДО строки объявления:
console.log(first());   // работает

function first() {      // Function Declaration
    return "JavaScript";
}

const second = function () {   // Function Expression
    return "JavaScript";
};

const third = () => "JavaScript";   // Arrow Function

console.log(first(), second(), third());   // JavaScript JavaScript JavaScript

function showSkills(skills) {
    for (let i = 0; i < skills.length; i++) {
        console.log(skills[i]);
    }
}

showSkills(developer.skills);   

// Функция только СОЗДАЁТ и ВОЗВРАЩАЕТ span, на страницу его не добавляет.
function createSkillTag(skill) {
    const span = document.createElement("span");
    span.classList.add("skill");        // реальный класс бейджа из css/styles.css
    span.textContent = skill;
    return span;
}

function renderSkills(skills) {
    const container = document.querySelector("#skills-list");
    container.replaceChildren();      

    for (let i = 0; i < skills.length; i++) {
        const tag = createSkillTag(skills[i]);
        container.appendChild(tag);
    }
}

renderSkills(developer.skills);

function createServiceCard(service, index) {
    const card = document.createElement("article");
    card.classList.add("service-card");

    const icon = document.createElement("span");
    icon.classList.add("service-icon");
    icon.textContent = service.icon;

    const number = document.createElement("span");
    number.classList.add("card-number");
    number.textContent = String(index + 1).padStart(2, "0");   // 01, 02, 03, 04

    const title = document.createElement("h3");
    title.textContent = service.title;

    const description = document.createElement("p");
    description.textContent = service.description;

    const arrow = document.createElement("span");
    arrow.classList.add("card-arrow");
    arrow.textContent = "↗";

    // Лаба 13, задание 14: кнопка «Заказать» хранит значение услуги в data-service
    const orderBtn = document.createElement("button");
    orderBtn.type = "button";
    orderBtn.classList.add("service-order");
    orderBtn.textContent = "Заказать";
    orderBtn.dataset.service = service.value;          // совпадает с option.value в форме
    orderBtn.setAttribute("aria-label", "Заказать услугу: " + service.title);
    orderBtn.addEventListener("click", () => orderService(orderBtn.dataset.service));

    card.appendChild(icon);
    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(orderBtn);
    card.appendChild(arrow);

    return card;                        // возвращаем article, на страницу не добавляем
}

function renderServices(services) {
    const container = document.querySelector("#services-list");
    container.replaceChildren();        // очищаем перед выводом

    for (let i = 0; i < services.length; i++) {
        const card = createServiceCard(services[i], i);
        container.appendChild(card);
    }
}

renderServices(developer.services);

console.log(developer.services.length);   // 4

renderSkills(developer.skills);
renderServices(developer.services);       

const oldTitle = developer.services[1].title;
developer.services[1].title = "Адаптивная вёрстка сайтов";
renderServices(developer.services);
console.log(document.querySelector("#services-list").children.length);   
console.log(document.querySelector("#services-list .service-card:nth-child(2) h3").textContent);   

developer.services[1].title = oldTitle;
renderServices(developer.services);


/* ================= Лаба 14: JSON и Web Storage ================= */

// Ключи localStorage в одном месте, чтобы не ошибиться в написании
const STORAGE_KEYS = {
    theme: "theme",
    filters: "filters",
    draft: "draft",
    favorites: "favorites"
};

// Безопасное чтение JSON: если ключа нет (null) или JSON повреждён — вернём запасное значение
function loadJSON(key, fallback) {
    try {
        return JSON.parse(localStorage.getItem(key) ?? JSON.stringify(fallback));
    } catch (error) {
        console.warn("Повреждённые данные в localStorage, ключ:", key, error.message);
        return fallback;
    }
}

// Безопасная запись: хранилище может быть недоступно (приватный режим, переполнение)
function saveJSON(key, value) {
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

const faqQuestions = document.querySelectorAll(".faq-question");   
console.log("Вопросов FAQ:", faqQuestions.length);                

for (const question of faqQuestions) {
    console.log("Вопрос:", question.textContent.trim());
}

function setFaqState(item, isOpen) {
    const button = item.querySelector(".faq-question");
    const icon = button.querySelector("span");
    item.classList.toggle("active", isOpen);                      
    button.setAttribute("aria-expanded", String(isOpen));
    icon.textContent = isOpen ? "−" : "＋";                       
}

function toggleFaq(button) {
    const item = button.closest(".faq-item");                      
    const wasOpen = item.classList.contains("active");

    for (const other of document.querySelectorAll(".faq-item")) {  
        setFaqState(other, false);
    }
    if (!wasOpen) {                                               
        setFaqState(item, true);
    }
}

for (const question of faqQuestions) {
    question.addEventListener("click", () => toggleFaq(question));
}

const reviews = [                                                  
    { text: "«Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!»", author: "Алина М.", initials: "АМ", rating: 5 },
    { text: "«Понятная структура и аккуратный код. Видно, что проект развивается от лекции к лекции.»", author: "Бекзат Т.", initials: "БТ", rating: 4 },
    { text: "«Тёмная тема и раскрывающиеся вопросы сделали сайт по-настоящему интерактивным.»", author: "Айгерим К.", initials: "АК", rating: 5 }
];
let currentIndex = 0;
console.log(reviews[currentIndex]);

const reviewText = document.querySelector("#review-text");
const reviewAuthor = document.querySelector("#review-author");
const reviewStars = document.querySelector(".review-stars");
const reviewCounter = document.querySelector("#review-counter");
const reviewAvatar = document.querySelector(".review-avatar");
const prevReviewBtn = document.querySelector("#prev-review");
const nextReviewBtn = document.querySelector("#next-review");

function renderSlide() {                                           
    const review = reviews[currentIndex];
    reviewText.textContent = review.text;
    reviewAuthor.textContent = review.author;
    reviewAvatar.textContent = review.initials;
    reviewStars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
    reviewStars.setAttribute("aria-label", "Оценка: " + review.rating + " из 5");
    reviewCounter.textContent =
        String(currentIndex + 1).padStart(2, "0") + " / " + String(reviews.length).padStart(2, "0");
}

function nextSlide() {                                           
    currentIndex = (currentIndex + 1) % reviews.length;            
    renderSlide();
}

function prevSlide() {                                             
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;   
    renderSlide();
}

nextReviewBtn.addEventListener("click", nextSlide);           
prevReviewBtn.addEventListener("click", prevSlide);
renderSlide();                                                    

// Лаба 14, задания 9–10: автоматическая смена отзывов каждые 5 секунд
const SLIDE_DELAY = 5000;
const reviewsSlider = document.querySelector(".reviews-slider");
let intervalId = null;                                            // ID таймера; null — таймер не запущен

function startSlider() {
    if (intervalId !== null) return;                              // защита от второго интервала
    intervalId = setInterval(nextSlide, SLIDE_DELAY);             // передаём функцию, а не nextSlide()
}

function stopSlider() {
    clearInterval(intervalId);
    intervalId = null;                                            // clearInterval сам переменную не сбрасывает
}

reviewsSlider.addEventListener("mouseenter", stopSlider);         // курсор над отзывами — пауза
reviewsSlider.addEventListener("mouseleave", startSlider);        // курсор ушёл — продолжаем
reviewsSlider.addEventListener("focusin", stopSlider);            // то же для управления с клавиатуры
reviewsSlider.addEventListener("focusout", startSlider);
startSlider();                                                    // запуск после начального рендера

const projects = [
    {
        id: 1,
        title: "Creative Studio",
        description: "Одностраничный сайт креативного агентства с крупным героем и портфолио.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 5,
        year: 2026,
        image: "Img/projects/landing-1.svg"
    },
    {
        id: 2,
        title: "Digital Space",
        description: "Лендинг цифровой студии с анимированными блоками и формой заявки.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2025,
        image: "Img/projects/landing-2.svg"
    },
    {
        id: 3,
        title: "Travel Mood",
        description: "Яркая страница путешествий: маршруты, цены и галерея.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 3,
        year: 2023,
        image: "Img/projects/landing-3.svg"
    },
    {
        id: 4,
        title: "Fit Start",
        description: "Промо-страница фитнес-клуба с расписанием и тарифами.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2024,
        image: "Img/projects/landing-4.svg"
    },
    {
        id: 5,
        title: "Sneaker Hub",
        description: "Магазин кроссовок с каталогом, фильтрами и корзиной.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5,
        year: 2026,
        image: "Img/projects/shop-1.svg"
    },
    {
        id: 6,
        title: "Coffee Corner",
        description: "Онлайн-магазин кофе и аксессуаров с карточками товаров.",
        category: "shop",
        technologies: ["HTML", "CSS"],
        rating: 4,
        year: 2024,
        image: "Img/projects/shop-2.svg"
    },
    {
        id: 7,
        title: "Book Nest",
        description: "Интернет-магазин книг с рейтингом и подборками.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 3,
        year: 2025,
        image: "Img/projects/shop-3.svg"
    },
    {
        id: 8,
        title: "Plant Place",
        description: "Магазин комнатных растений с адаптивной сеткой товаров.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2023,
        image: "Img/projects/shop-4.svg"
    },
    {
        id: 9,
        title: "Task Flow",
        description: "Планировщик задач с категориями, приоритетами и статусами.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5,
        year: 2026,
        image: "Img/projects/app-1.svg"
    },
    {
        id: 10,
        title: "Budget Pal",
        description: "Приложение учёта расходов с диаграммами по категориям.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 4,
        year: 2025,
        image: "Img/projects/app-2.svg"
    },
    {
        id: 11,
        title: "Weather Now",
        description: "Погодное приложение с прогнозом на неделю.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 3,
        year: 2024,
        image: "Img/projects/app-3.svg"
    },
    {
        id: 12,
        title: "Habit Track",
        description: "Трекер привычек с календарём и счётчиком серий.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2023,
        image: "Img/projects/app-4.svg"
    }
];
console.log("Проектов в массиве:", projects.length);   

// Лаба 14, задание 1: массив projects → JSON-строка → обратно в массив
const jsonProjects = JSON.stringify(projects);
const restoredProjects = JSON.parse(jsonProjects);
console.log(typeof jsonProjects, restoredProjects.length);   // "string" 12
console.log(typeof restoredProjects, Array.isArray(restoredProjects));   // "object" true

const projectTitles = projects.map(project => project.title);
console.log(projectTitles);
console.log(projectTitles.length === projects.length);   // true

const foundProject = projects.find(project => project.id === 5);
console.log(foundProject);                                // объект Sneaker Hub
const missingProject = projects.find(project => project.id === 999);
console.log(missingProject);                              // undefined
if (missingProject) {
    console.log(missingProject.title);
} else {
    console.log("Проект с таким ID не найден");
}

const hasReact = projects.some(project => project.technologies.includes("React"));
const hasVue = projects.some(project => project.technologies.includes("Vue"));
console.log(hasReact);   // true
console.log(hasVue);     // false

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

updateProjects();                                          

const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#contact-name");
const emailInput = document.querySelector("#contact-email");
const phoneInput = document.querySelector("#contact-phone");
const serviceSelect = document.querySelector("#contact-service");
const messageInput = document.querySelector("#contact-message");
const agreementInput = document.querySelector("#contact-agreement");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const phoneError = document.querySelector("#phone-error");
const serviceError = document.querySelector("#service-error");
const messageError = document.querySelector("#message-error");
const agreementError = document.querySelector("#agreement-error");
const messageCounter = document.querySelector("#message-counter");
const formFeedback = document.querySelector("#form-feedback");


const nameRe = /^[A-Za-zА-Яа-яЁёүҮөӨҢң\s-]+$/u;       
const emailRe = /^[\w.-]+@[\w.-]+\.[a-z]{2,}$/i;           
const phoneRe = /^\+996\d{9}$/;                     
const MESSAGE_MAX = 500;

function showResult(input, error, message) {
    error.textContent = message;
    input.classList.toggle("invalid", message !== "");
    input.classList.toggle("valid", message === "");
    input.setAttribute("aria-invalid", String(message !== ""));
    return message === "";                                    
}
function validateName() {
    const value = nameInput.value.trim();
    let message = "";
    if (value === "") {
        message = "Введите имя";
    } else if (value.length < 2 || value.length > 50) {
        message = "Имя должно содержать от 2 до 50 символов";
    } else if (!nameRe.test(value)) {
        message = "Имя может содержать только буквы, пробел и дефис";
    }
    return showResult(nameInput, nameError, message);
}

function validateEmail() {
    const value = emailInput.value.trim();
    let message = "";
    if (value === "") {
        message = "Введите email";
    } else if (!emailRe.test(value)) {
        message = "Введите корректный email, например student@example.com";
    }
    return showResult(emailInput, emailError, message);
}
function validatePhone() {
    const phone = phoneInput.value.trim().replace(/[\s()-]/g, "");   
    let message = "";
    if (phone === "") {
        message = "Введите номер телефона";
    } else if (!phoneRe.test(phone)) {
        message = "Введите номер в формате +996 (700) 123-456";
    }
    return showResult(phoneInput, phoneError, message);
}
function formatPhone(value) {
    let digits = value.replace(/\D/g, "");                    
    if (digits.startsWith("996")) {
        digits = digits.slice(3);                             
    }
    if (digits.startsWith("0")) {
        digits = digits.slice(1);                             
    }
    digits = digits.slice(0, 9);                             
    if (digits === "") {
        return "";                                           
    }
    let result = `+996 (${digits.slice(0, 3)}`;
    if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
    if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
    return result;
}

phoneInput.addEventListener("input", () => {
    phoneInput.value = formatPhone(phoneInput.value);
});

function validateService() {
    const message = serviceSelect.value === "" ? "Выберите услугу" : "";
    return showResult(serviceSelect, serviceError, message);
}

function validateMessage() {
    const length = messageInput.value.trim().length;
    let message = "";
    if (length < 10) {
        message = "Сообщение должно содержать минимум 10 символов (сейчас " + length + ")";
    } else if (length > MESSAGE_MAX) {
        message = "Сообщение не должно быть длиннее " + MESSAGE_MAX + " символов";
    }
    return showResult(messageInput, messageError, message);
}

function validateAgreement() {
    const message = agreementInput.checked ? "" : "Необходимо согласие на обработку данных";
    return showResult(agreementInput, agreementError, message);
}

function updateMessageCounter() {
    messageCounter.textContent = messageInput.value.length + " / " + MESSAGE_MAX;   
}
messageInput.addEventListener("input", updateMessageCounter);

// Лаба 14, задание 5: черновик сообщения (сохраняем ТОЛЬКО текст сообщения)
function saveDraft() {
    try {
        localStorage.setItem(STORAGE_KEYS.draft, messageInput.value);
    } catch (error) {
        console.warn("Не удалось сохранить черновик:", error.message);
    }
}

function clearDraft() {
    try {
        localStorage.removeItem(STORAGE_KEYS.draft);
    } catch (error) {
        console.warn("Не удалось удалить черновик:", error.message);
    }
}

let savedDraft = null;
try {
    savedDraft = localStorage.getItem(STORAGE_KEYS.draft);
} catch (error) {
    console.warn("localStorage недоступен:", error.message);
}
messageInput.value = (savedDraft ?? "").slice(0, MESSAGE_MAX);    // восстанавливаем textarea
updateMessageCounter();                                           // и счётчик символов
messageInput.addEventListener("input", saveDraft);

const textFields = [
    { input: nameInput, validate: validateName },
    { input: emailInput, validate: validateEmail },
    { input: phoneInput, validate: validatePhone },
    { input: messageInput, validate: validateMessage }
];
textFields.forEach(({ input, validate }) => {
    input.addEventListener("blur", validate);                
    input.addEventListener("input", () => {
        if (input.classList.contains("invalid")) {
            validate();                                       
        }
    });
});
serviceSelect.addEventListener("change", validateService);
agreementInput.addEventListener("change", validateAgreement);

function setFeedback(text, type = "") {
    formFeedback.textContent = text;
    formFeedback.classList.toggle("success", type === "success");
    formFeedback.classList.toggle("error", type === "error");
}

function clearFormState() {
    const fields = [nameInput, emailInput, phoneInput, serviceSelect, messageInput, agreementInput];
    const errors = [nameError, emailError, phoneError, serviceError, messageError, agreementError];
    fields.forEach(field => {
        field.classList.remove("invalid", "valid");
        field.removeAttribute("aria-invalid");
    });
    errors.forEach(error => {
        error.textContent = "";
    });
    updateMessageCounter();                                 
}

// ================= Лаба 14: асинхронная отправка формы =================

// Задание 14: блок статуса внутри формы и состояния интерфейса
const statusBox = document.querySelector("#form-status");
const statusSpinner = statusBox.querySelector(".spinner");
const statusText = document.querySelector("#status-text");
const sendBtn = document.querySelector("#send-btn");

function setState(type, message = "") {
    statusBox.classList.remove("loading", "success", "error");
    statusBox.classList.add(type);
    statusBox.hidden = false;
    statusSpinner.hidden = type !== "loading";                    // спиннер виден только при Loading
    statusText.textContent = message;
    sendBtn.disabled = type === "loading";                        // кнопка заблокирована, пока идёт отправка
}

function hideState() {
    statusBox.classList.remove("loading", "success", "error");
    statusBox.hidden = true;
    statusSpinner.hidden = true;
    statusText.textContent = "";
}

// Блокировка и разблокировка полей формы на время отправки
function setFormDisabled(isDisabled) {
    contactForm.querySelectorAll("input, select, textarea").forEach(field => {
        field.disabled = isDisabled;
    });
    contactForm.setAttribute("aria-busy", String(isDisabled));
}

// Задание 12: имитация запроса к серверу через Promise (реальный HTTP-запрос не выполняется)
function sendForm(success = true) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (success) {
                resolve("Заявка принята!");
            } else {
                reject(new Error("Ошибка отправки"));
            }
        }, 2000);
    });
}

// Проверка Promise в консоли: отдельно успех и ошибка, finally выполняется в обоих случаях
sendForm(true)
    .then(message => console.log("Promise (успех):", message))
    .catch(error => console.log("Promise (ошибка):", error.message))
    .finally(() => console.log("Promise (успех): завершено"));
sendForm(false)
    .then(message => console.log("Promise (успех):", message))
    .catch(error => console.log("Promise (ошибка):", error.message))
    .finally(() => console.log("Promise (ошибка): завершено"));

// Для защиты работы: index.html?send=ok — всегда успех, index.html?send=fail — всегда ошибка
function pickSendResult() {
    const forced = new URLSearchParams(location.search).get("send");
    if (forced === "ok") return true;
    if (forced === "fail") return false;
    return Math.random() > 0.3;                                   // примерно 70% успеха
}

// Задание 13: прежний submit заменён. Шесть проверок лабораторной №13 сохранены.
let sending = false;                                              // флаг: защита от повторного submit

contactForm.addEventListener("submit", async event => {
    event.preventDefault();
    if (sending) return;                                          // отправка уже идёт
    setFeedback("");
    hideState();

    const checks = [validateName(), validateEmail(), validatePhone(),
        validateService(), validateMessage(), validateAgreement()];
    if (!checks.every(Boolean)) {
        const firstInvalid = contactForm.querySelector(".invalid");
        if (firstInvalid) {
            firstInvalid.focus();
        }
        setFeedback("Проверьте форму: исправьте отмеченные поля.", "error");
        return;                                                   // некорректная форма не отправляется
    }

    const data = Object.fromEntries(new FormData(contactForm));   // собираем данные ДО блокировки полей
    sending = true;
    setFormDisabled(true);
    setState("loading", "Отправляем...");

    try {
        const result = await sendForm(pickSendResult());
        console.log("Данные формы (обработаны локально, без сервера):", data);
        setFormDisabled(false);                                   // сначала разблокируем, затем очищаем
        contactForm.reset();
        clearFormState();                                         // ошибки, подсветка и счётчик символов
        clearDraft();                                             // при успехе черновик удаляется
        setState("success", "Спасибо, " + data.name.trim() + "! " + result);
    } catch (error) {
        setState("error", error.message + ". Данные сохранены, попробуйте ещё раз.");   // черновик и поля остаются
    } finally {
        sending = false;
        setFormDisabled(false);
        sendBtn.disabled = false;
    }
});

function orderService(value) {
    serviceSelect.value = value;                              
    validateService();                                        
    contactForm.scrollIntoView({ behavior: "smooth", block: "center" });
    nameInput.focus({ preventScroll: true });                 
}
