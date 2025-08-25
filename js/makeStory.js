import { createNav } from "./nav.js";

export function makeStoryPage() {
    const makePage = document.createElement("section");
    const inputSection = document.createElement("section");
    const aurthorInput = document.createElement("input");
    const titleInput = document.createElement("input");
    const descriptionInput = document.createElement("input");
    const contentInput = document.createElement("input");
    const imgInput = document.createElement("img");
    const nav = createNav();

    makePage.classList.add("makePage");
    inputSection.classList.add("Inputs");
    aurthorInput.classList.add("");
    titleInput.classList.add("");
    descriptionInput.classList.add("");
    contentInput.classList.add("");
    imgInput.classList.add("");

    inputSection.append(aurthorInput, titleInput, descriptionInput, contentInput, imgInput);
    makePage.append(nav, inputSection);

    return makePage;
}