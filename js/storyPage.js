import { createNav } from "./nav.js";
import { createStory } from "./news.js";

export function createStoryPage(description, content, imgUrl) {
    const storyPage = document.createElement("section");
    const nav = createNav();
    const story = createStory(description, content, imgUrl);

    storyPage.classList.add("story");

    storyPage.append(nav, story)

    return storyPage;
}