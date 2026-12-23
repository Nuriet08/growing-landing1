import { requestJSON } from "./api.js";

const BASE = "https://jsonplaceholder.typicode.com";
const STEP = 6;

const list = document.querySelector("#blog-list");
const search = document.querySelector("#blog-search");
const select = document.querySelector("#blog-author");
const status = document.querySelector("#blog-status");
const retry = document.querySelector("#blog-retry");
const more = document.querySelector("#blog-more");

let posts = [];
let users = [];
let limit = STEP;
let loading = false;

function element(tag, text = "", className = "") {
    const node = document.createElement(tag);
    node.textContent = text;
    node.className = className;
    return node;
}

function setStatus(text, canRetry = false) {
    status.textContent = text;
    status.hidden = text === "";
    retry.hidden = !canRetry;
}

function createBlogCard(post) {
    const author = users.find(user => user.id === post.userId);
    const card = element("article", "", "blog-card");
    const button = element("button", "Читать подробнее", "blog-read");
    const comments = element("div", "", "blog-comments");
    button.type = "button";
    button.setAttribute("aria-expanded", "false");
    comments.hidden = true;

    let busy = false;      // идёт запрос комментариев этой карточки
    let loaded = false;    // комментарии уже получены

    async function loadComments() {
        if (busy || loaded) return;
        busy = true;
        comments.replaceChildren(element("p", "Загрузка комментариев..."));
        try {
            const data = await requestJSON(BASE + "/posts/" + post.id + "/comments");
            comments.replaceChildren();
            if (data.length === 0) comments.append(element("p", "Комментариев нет"));
            for (const comment of data) {
                comments.append(element("strong", comment.name), element("p", comment.body));
            }
            loaded = true;
        } catch (error) {
            const again = element("button", "Повторить", "blog-read");
            again.type = "button";
            again.addEventListener("click", loadComments);
            comments.replaceChildren(element("p", "Ошибка: " + error.message), again);
        } finally {
            busy = false;
        }
    }

    button.addEventListener("click", () => {
        comments.hidden = !comments.hidden;
        button.setAttribute("aria-expanded", String(!comments.hidden));
        button.textContent = comments.hidden ? "Читать подробнее" : "Скрыть";
        if (!comments.hidden) loadComments();
    });

    card.append(
        element("h3", post.title),
        element("p", post.body),
        element("p", author?.name ?? "Неизвестный автор", "blog-author-name"),
        button,
        comments
    );
    return card;
}

function filterPosts(query, authorId) {
    return posts.filter(post =>
        post.title.toLowerCase().includes(query.trim().toLowerCase()) &&
        (authorId === "all" || post.userId === Number(authorId))
    );
}

function renderBlog() {
    const filtered = filterPosts(search.value, select.value);
    list.replaceChildren(...filtered.slice(0, limit).map(createBlogCard));
    more.hidden = limit >= filtered.length;
    setStatus(filtered.length ? "" : "Публикации не найдены");
}

export async function loadBlog() {
    if (loading) return;
    loading = true;
    list.replaceChildren();
    more.hidden = true;
    setStatus("Загрузка...");
    try {
        [posts, users] = await Promise.all([
            requestJSON(BASE + "/posts"),
            requestJSON(BASE + "/users")
        ]);
        const all = new Option("Все авторы", "all");
        select.replaceChildren(all, ...users.map(user => new Option(user.name, user.id)));
        renderBlog();
    } catch (error) {
        posts = [];
        setStatus("Ошибка: " + error.message, true);
    } finally {
        loading = false;
    }
}

function resetAndRender() {
    if (posts.length === 0) return;
    limit = STEP;
    renderBlog();
}

search.addEventListener("input", resetAndRender);
select.addEventListener("change", resetAndRender);
more.addEventListener("click", () => {
    limit += STEP;
    renderBlog();
});
retry.addEventListener("click", loadBlog);
