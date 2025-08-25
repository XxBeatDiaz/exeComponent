import { createNav } from "./nav.js";
import { createNewsCard } from "./news.js";

export function createHomePage(cards = []) {
    const homePage = document.createElement("section");
    const cardsE = document.createElement("div");
    const nav = createNav();

    homePage.classList.add("homePage");
    cardsE.classList.add("cards");
    cardsE.id = "cards";

    cards.forEach((c) => {
        const card = createNewsCard(c.author, c.title, c.imgUrl);

        cardsE.appendChild(card);
    })

    homePage.append(nav, cardsE);

    return homePage;
}