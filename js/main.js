import "./profile.js";
import { initTheme } from "./theme.js";
import { initFAQ } from "./faq.js";
import { initForm } from "./form.js";
import { reload } from "./content.js";
import { loadBlog } from "./blog.js";

async function init() {
    initTheme();
    initFAQ();
    initForm();
    await Promise.allSettled([reload(), loadBlog()]);
    if (new URLSearchParams(location.search).get("demo") === "http") {
        const { demo } = await import("./http-demo.js");
        await demo();
    }
}

init().catch(console.error);
