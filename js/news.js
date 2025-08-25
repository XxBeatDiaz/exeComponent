export function createNewsCard(author, title, imgUrl) {
    const card = document.createElement("article");
    const img = document.createElement("img");
    const titleE = document.createElement("h2");
    const authorE = document.createElement("address");

    card.classList.add("card");
    img.classList.add("cardImg");
    titleE.classList.add("title");
    authorE.classList.add("author");

    img.src = imgUrl;
    titleE.textContent = title;
    authorE.textContent = author;

    card.append(authorE, img, titleE);

    return card;
}

export function createStory(description, content, imgUrl) {
    const story = document.createElement("article");
    const img = document.createElement("img");
    const descriptionE = document.createElement("p");
    const contentE = document.createElement("p");

    story.classList.add("story")
    img.classList.add("pageImg");
    descriptionE.classList.add("description");
    contentE.classList.add("content");

    img.src = imgUrl;
    descriptionE.textContent = description;
    contentE.textContent = content;

    story.append(img, descriptionE, contentE);

    return story;
}

const url = "https://newsapi.org/v2/everything?q=tesla&from=2025-07-25&sortBy=publishedAt&apiKey=909d9728fb8c4e748890248453d9273e";

const res = await fetch(url)
const data = await res.json();

console.log(data.articles);

