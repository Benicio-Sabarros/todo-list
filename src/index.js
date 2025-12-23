import "./styles.css";
import {renderHome} from "./home.js";
import {renderMenu} from "./menu.js";
import {renderAbout} from "./about.js";

function loadPage(renderFn){
    const content = document.getElementById("content");
    content.innerHTML = renderFn();
}

document.getElementById("homeTab").addEventListener("click", () => loadPage(renderHome));
document.getElementById("menuTab").addEventListener("click", () => loadPage(renderMenu));
document.getElementById("aboutTab").addEventListener("click", () => loadPage(renderAbout));

loadPage(renderHome);