// Лаба 14, задание 02: проверка всех методов localStorage на тестовой странице.
// innerHTML не используется — вывод только через textContent.

const logEl = document.querySelector("#log");
const lines = [];

function log(text) {
    lines.push(text);
    logEl.textContent = lines.join("\n");
    console.log(text);
}

function snapshot() {
    const copy = {};
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        copy[key] = localStorage.getItem(key);
    }
    return copy;
}

function runTest() {
    lines.length = 0;
    const backup = snapshot();                       // копия рабочих ключей на случай общего origin
    log("Резервная копия ключей: " + Object.keys(backup).length);

    localStorage.clear();
    log("1) после clear(), length: " + localStorage.length);

    localStorage.setItem("theme", "dark");
    localStorage.setItem("lang", "ru");
    log("2) после setItem ×2, length: " + localStorage.length);

    log("3) getItem('theme'): " + localStorage.getItem("theme"));
    log("4) getItem('lang'): " + localStorage.getItem("lang"));
    log("5) отсутствующий ключ 'user': " + localStorage.getItem("user"));   // null

    log("6) key(0): " + localStorage.key(0));
    log("7) key(1): " + localStorage.key(1));
    log("8) key(5) — такого индекса нет: " + localStorage.key(5));          // null

    localStorage.removeItem("theme");
    log("9) после removeItem('theme'), length: " + localStorage.length);

    localStorage.clear();
    log("10) после clear(), length: " + localStorage.length);

    // возвращаем рабочие настройки: clear() их не должен «потерять»
    for (const key of Object.keys(backup)) {
        localStorage.setItem(key, backup[key]);
    }
    log("Рабочие ключи восстановлены, length: " + localStorage.length);
}

document.querySelector("#run-test").addEventListener("click", runTest);

document.querySelector("#save-demo").addEventListener("click", () => {
    localStorage.setItem("demo", "42");
    log("Записано demo=42. Нажмите F5 — значение должно остаться.");
});

document.querySelector("#show-keys").addEventListener("click", () => {
    lines.length = 0;
    log("Ключей в хранилище: " + localStorage.length);
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        log(i + ": " + key + " = " + localStorage.getItem(key));
    }
});

// После перезагрузки показываем, что сохранилось
log("demo после загрузки страницы: " + localStorage.getItem("demo"));   // "42" или null
