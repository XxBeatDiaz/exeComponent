import { createNav } from "./nav.js";
import { createGridCards } from "./news.js";

export async function createHomePage() {
    const homePage = document.createElement("section");
    const nav = createNav();
    const cards = await createGridCards();

    homePage.classList.add("homePage");
    homePage.append(nav, cards);

    return homePage;
}