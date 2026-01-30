import "./style.css";
import {loadHome} from "./home.js";
import {loadMenu} from "./menu.js";
import { loadAbout } from "./about.js";

const navButtons = document.querySelectorAll("nav button");

navButtons.forEach(button => {
  button.addEventListener("click", () => {
    navButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
  })
});

function clear(){
    const content = document.getElementById("content");
    content.textContent = '';
}

const homeBtn = document.getElementById('home-btn');
const menuBtn = document.getElementById('menu-btn');
const aboutBtn = document.getElementById('about-btn');

homeBtn.addEventListener('click', () =>{
    clear();
    loadHome();
})

menuBtn.addEventListener('click', () => {
    clear();
    loadMenu();
})

aboutBtn.addEventListener('click', () => {
    clear();
    loadAbout()
})

loadHome();