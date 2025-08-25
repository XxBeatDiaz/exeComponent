import { loadReq } from "./state.js";

export function createNewsCard(card) {
    const cardE = document.createElement("article");
    const img = document.createElement("img");
    const titleE = document.createElement("h2");
    const authorE = document.createElement("address");

    cardE.classList.add("card");
    img.classList.add("cardImg");
    titleE.classList.add("title");
    authorE.classList.add("author");

    img.setAttribute("alt", "image");

    let src = card.urlToImage;

    
    if (!src || src === `https://images.bild.de/68aa4b288c33b226bcae5cac/e00135d5b677190aae78e1563366f378,649f8b4f?w=1280`){
        src = "../assests/Ai.png";
    }

    img.src = src;
    titleE.textContent = card.title;
    authorE.textContent = card.author;

    cardE.append(authorE, img, titleE);

    return cardE;
}

export async function createGridCards() {
    const cards = document.createElement("div");
    cards.classList.add("cards");
    cards.id = "cards";

    const data = await loadReq();

    data.articles.forEach(c => {
        const card = createNewsCard(c);
        cards.appendChild(card);
    });
    return cards;
}

export function createStory(description, content, imgUrl) {
    const story = document.createElement("article");
    const img = document.createElement("img");
    const descriptionE = document.createElement("p");
    const contentE = document.createElement("p");

    story.classList.add("story");
    img.classList.add("pageImg");
    descriptionE.classList.add("description");
    contentE.classList.add("content");

    img.src = imgUrl;
    descriptionE.textContent = description;
    contentE.textContent = content;

    story.append(img, descriptionE, contentE);

    return story;
}