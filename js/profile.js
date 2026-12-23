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
