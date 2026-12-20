const fullName = 'Nuriet';
const profession = 'Веб-разработчик';
const city = 'Бишкек';

let projectsCount = 5;      
let experience = 8;        
let age = 20;          
let userRole = 'student'; 
let isRegistered = true;    
let accessAge = 20;         
let basePrice = 10000;      

document.querySelector('#projectsCount').value = projectsCount;
document.querySelector('#experience').value = experience;
document.querySelector('#age').value = age;
document.querySelector('#userRole').value = userRole;
document.querySelector('#isRegistered').value = isRegistered ? 'yes' : 'no';
document.querySelector('#accessAge').value = accessAge;
document.querySelector('#basePrice').value = basePrice;

let level;
let ageStatus;
let juniorStatus;
let juniorShort;
let juniorIcon;

if (projectsCount < 0) {
    level = 'Некорректное количество проектов!';
} else if (projectsCount === 0) {
    level = 'Нет проектов';
} else if (projectsCount <= 2) {
    level = 'Новичок';
} else if (projectsCount <= 5) {
    level = 'Начинающий разработчик';
} else if (projectsCount <= 10) {
    level = 'Продвинутый разработчик';
} else {
    level = 'Опытный разработчик';
}

if (age < 0) {
    ageStatus = 'Некорректный возраст!';
} else if (age >= 18) {
    ageStatus = 'Совершеннолетний';
} else {
    ageStatus = 'Несовершеннолетний';
}

if (projectsCount < 0 || age < 0 || experience < 0) {
    juniorStatus = 'Невозможно определить: ошибка в данных';
    juniorShort = 'Ошибка в данных';
    juniorIcon = '⚠️';
} else if (age >= 18 && experience >= 6 && projectsCount >= 3) {
    juniorStatus = 'Можно получить Junior';
    juniorShort = 'Можно получить';
    juniorIcon = '✅';
} else {
    juniorStatus = 'Пока нельзя получить Junior';
    juniorShort = 'Пока нельзя';
    juniorIcon = '⛔';
}

document.querySelector('#level-result').textContent = level;
document.querySelector('#level-age-status').textContent = ageStatus;
document.querySelector('#junior-icon').textContent = juniorIcon;
document.querySelector('#junior-result').textContent = juniorStatus;

let accessTitle;
let accessNote;
let accessShort;
let accessIcon;
let discountPercent;
let discountText;
let discountAmountText;
let finalPriceText;
let basePriceText;
let discountFullText;

const hasAccess = isRegistered && accessAge >= 18 && (userRole === 'student' || userRole === 'teacher');

if (hasAccess) {
    accessTitle = 'Доступ к проектам разрешён';
    accessNote = 'Совершеннолетний пользователь';
    accessShort = 'Разрешён';
    accessIcon = '✅';
} else if (!isRegistered) {
    accessTitle = 'Доступ запрещён';
    accessNote = 'Сначала зарегистрируйтесь!';
    accessShort = 'Запрещён (сначала зарегистрируйтесь!)';
    accessIcon = '⛔';
} else if (accessAge < 0) {
    accessTitle = 'Некорректный возраст!';
    accessNote = 'Возраст не может быть отрицательным';
    accessShort = 'Ошибка в данных';
    accessIcon = '⚠️';
} else if (accessAge < 18) {
    accessTitle = 'Доступ запрещён';
    accessNote = 'Только с 18 лет!';
    accessShort = 'Запрещён (только с 18 лет!)';
    accessIcon = '⛔';
} else {
    accessTitle = 'Доступ запрещён';
    accessNote = 'Статус «гость» не даёт доступа';
    accessShort = 'Запрещён (статус гость)';
    accessIcon = '⛔';
}

if (userRole === 'student') {
    discountPercent = 30;
} else if (userRole === 'teacher') {
    discountPercent = 20;
} else {
    discountPercent = 0;
}

if (!isRegistered) {
    basePriceText = basePrice < 0 ? 'Некорректная стоимость!' : basePrice + ' сом';
    discountText = '—';
    discountAmountText = '—';
    finalPriceText = 'Сначала зарегистрируйтесь!';
    discountFullText = '—';
} else if (basePrice < 0) {
    basePriceText = 'Некорректная стоимость!';
    discountText = '—';
    discountAmountText = '—';
    finalPriceText = 'Некорректная стоимость!';
    discountFullText = '—';
} else {
    const discountAmount = basePrice * discountPercent / 100;
    const finalPrice = basePrice - discountAmount;
    basePriceText = basePrice + ' сом';
    discountText = discountPercent + '%';
    discountAmountText = discountAmount + ' сом';
    finalPriceText = finalPrice + ' сом';
    discountFullText = discountText + ' (' + discountAmountText + ')';
}

document.querySelector('#access-icon').textContent = accessIcon;
document.querySelector('#access-title').textContent = accessTitle;
document.querySelector('#access-note').textContent = accessNote;
document.querySelector('#access-discount').textContent = discountText;
document.querySelector('#access-discount-amount').textContent = discountAmountText;
document.querySelector('#access-final').textContent = finalPriceText;

const projectType = document.querySelector('#projectType').value;

let categoryTitle;
let categoryDescription;
let categoryExample;

switch (projectType) {
    case 'web':
        categoryTitle = 'Веб-сайт';
        categoryDescription = 'Создание сайтов и веб-приложений для бизнеса и портфолио.';
        categoryExample = 'Интернет-магазин';
        break;
    case 'mobile':
        categoryTitle = 'Мобильное приложение';
        categoryDescription = 'Приложения для смартфонов.';
        categoryExample = 'Приложение доставки';
        break;
    case 'game':
        categoryTitle = 'Игра';
        categoryDescription = 'Разработка компьютерных игр.';
        categoryExample = '2D-платформер';
        break;
    case 'design':
        categoryTitle = 'UX/UI дизайн';
        categoryDescription = 'Дизайн интерфейсов.';
        categoryExample = 'Макет в Figma';
        break;
    case 'other':
        categoryTitle = 'Другое';
        categoryDescription = 'Другие цифровые проекты.';
        categoryExample = 'Собственный проект';
        break;
    default:
        categoryTitle = 'Категория не найдена';
        categoryDescription = '—';
        categoryExample = '—';
}

document.querySelector('#category-title').textContent = categoryTitle;
document.querySelector('#category-description').textContent = categoryDescription;
document.querySelector('#category-example').textContent = categoryExample;

const projectStatus = projectsCount >= 5 ? 'Завершён' : 'В разработке';

let finalAgeText;
if (age < 0) {
    finalAgeText = ageStatus;
} else {
    finalAgeText = age + ' лет (' + ageStatus.toLowerCase() + ')';
}

document.querySelector('#profile-name').textContent = fullName;
document.querySelector('#profile-profession').textContent = profession;

document.querySelector('#final-name').textContent = fullName;
document.querySelector('#final-profession').textContent = profession;
document.querySelector('#final-city').textContent = city;
document.querySelector('#final-age').textContent = finalAgeText;
document.querySelector('#final-projects').textContent = projectsCount;
document.querySelector('#final-experience').textContent = experience + ' мес.';
document.querySelector('#final-level').textContent = level;
document.querySelector('#final-junior').textContent = juniorShort;
document.querySelector('#final-category').textContent = categoryTitle;
document.querySelector('#final-description').textContent = categoryDescription;
document.querySelector('#final-example').textContent = categoryExample;
document.querySelector('#final-access').textContent = accessShort;
document.querySelector('#final-base').textContent = basePriceText;
document.querySelector('#final-discount').textContent = discountFullText;
document.querySelector('#final-total').textContent = finalPriceText;
document.querySelector('#final-status').textContent = projectStatus;
