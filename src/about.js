export const loadAbout = function loadAbout(){
    const content = document.getElementById('content');

    const about = document.createElement("div");
    about.classList.add("about");

    const heading = document.createElement('h1');
    heading.textContent = "Our Story";

    const paragraph = document.createElement('p');
    paragraph.textContent = "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Fugiat voluptatibus illo cum impedit? Asperiores similique dolores, deleniti, aliquam quos vel eveniet ab earum, saepe perspiciatis recusandae voluptatibus quod! Animi, error. Lorem ipsum, dolor sit amet consectetur adipisicing elit. Fugiat voluptatibus illo cum impedit? Asperiores similique dolores, deleniti, aliquam quos vel eveniet ab earum, saepe perspiciatis recusandae voluptatibus quod! Animi, error."

    about.append(heading, paragraph);
    content.append(about);
}