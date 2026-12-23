import { STORAGE_KEYS } from "./storage.js";

let orderHandler = null;

export function orderService(value) {
    if (orderHandler) orderHandler(value);
}

export function initForm() {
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

orderHandler = orderService;
}
