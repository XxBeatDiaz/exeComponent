import { links } from "./global.js";

const navLinks = [links.homePage, links.system, links.makeStory]

export function createNav() {
    const nav = document.createElement("nav")
    navLinks.forEach((l) => {
        const newLink = document.createElement("a");
        newLink.classList.add("link");
        newLink.textContent = l;
        nav.appendChild(newLink);
    })
    return nav;
}