import { root } from "./global.js";
import { createHomePage } from "./homePage.js";
import { createStoryPage } from "./storyPage.js";

const cards = [
    {
        author: "Beat Diaz",
        title: "AI משנה את עולם הפיתוח",
        imgUrl: "./assests/Ai.png"
    },
    {
        author: "Dana Cohen",
        title: "חדש: טכנולוגיה ירוקה בישראל",
        imgUrl: "./assests/greenTech.png"
    },
    {
        author: "Avi Levi",
        title: "התחזית: גל חום נוסף בסוף השבוע",
        imgUrl: "./assests/weather.png"
    },
    {
        author: "Beat Diaz",
        title: "AI משנה את עולם הפיתוח",
        imgUrl: "./assests/Ai.png"
    },
    {
        author: "Dana Cohen",
        title: "חדש: טכנולוגיה ירוקה בישראל",
        imgUrl: "./assests/greenTech.png"
    },
    {
        author: "Avi Levi",
        title: "התחזית: גל חום נוסף בסוף השבוע",
        imgUrl: "./assests/weather.png"
    },
    {
        author: "Beat Diaz",
        title: "AI משנה את עולם הפיתוח",
        imgUrl: "./assests/Ai.png"
    },
    {
        author: "Dana Cohen",
        title: "חדש: טכנולוגיה ירוקה בישראל",
        imgUrl: "./assests/greenTech.png"
    },
];


const homePage = await createHomePage();
root.appendChild(homePage);

const cardsList = document.getElementById("cards");
cardsList.addEventListener("click", (event) => {
    console.log(event.target);
    root.innerHTML = "";
    const storyPage = createStoryPage("description", "content", cards[0].imgUrl);
    root.appendChild(storyPage);
});