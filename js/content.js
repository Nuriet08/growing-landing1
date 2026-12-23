import { loadJSON } from "./api.js";
import { setProjects } from "./projects.js";
import { setServices } from "./services.js";
import { setReviews, stopSlider } from "./reviews.js";

const sections = [
    { key: "projects", empty: "Нет проектов", render: setProjects,
      content: ["#projects-list", "#count", "#empty-state", "#projects .show-more-wrap"] },
    { key: "services", empty: "Нет услуг", render: setServices, content: ["#services-list"] },
    { key: "reviews", empty: "Нет отзывов", render: setReviews, content: ["#reviews-slider"] }
];

let loading = false;

// Состояния: loading, error, empty, success
function showState(section, state, message = "") {
    const status = document.querySelector("#" + section.key + "-status");
    const retry = document.querySelector("#" + section.key + "-retry");
    const texts = { loading: "Загрузка...", error: "Ошибка: " + message, empty: section.empty, success: "" };
    status.textContent = texts[state];
    status.hidden = state === "success";
    retry.hidden = state !== "error";
    for (const selector of section.content) {
        document.querySelector(selector).hidden = state !== "success";
    }
}

function loadContent() {
    return Promise.all(sections.map(section => loadJSON(section.key + ".json")));
}

export async function reload() {
    if (loading) return;
    loading = true;
    stopSlider();
    sections.forEach(section => showState(section, "loading"));
    try {
        const data = await loadContent();
        sections.forEach((section, i) => {
            showState(section, data[i].length ? "success" : "empty");
            section.render(data[i]);
        });
    } catch (error) {
        stopSlider();
        sections.forEach(section => showState(section, "error", error.message));
    } finally {
        loading = false;
    }
}

for (const section of sections) {
    document.querySelector("#" + section.key + "-retry").addEventListener("click", reload);
}
