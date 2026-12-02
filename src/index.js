import "./styles.css";
import home from "./modules/homepage.js";
import about from "./modules/aboutpage.js";

console.log('Connection established successfully...');
home.render();

// event listeners
const homeBtn = document.querySelector('#homeBtn');
homeBtn.addEventListener('click', home.render);

const aboutBtn = document.querySelector('#aboutBtn');
aboutBtn.addEventListener('click', about.render);