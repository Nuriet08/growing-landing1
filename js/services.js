import { orderService } from "./form.js";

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

export function setServices(list) {
    renderServices(list);
}
