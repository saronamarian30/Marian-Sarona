let images = [
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original-wordmark.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original-wordmark.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original-wordmark.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original-wordmark.svg"
];

let index = 0;

let slide = document.getElementById("slide");
let prev = document.getElementById("prev");
let next = document.getElementById("next");

next.addEventListener("click", function() {

    index++;

    if (index >= images.length) {
        index = 0;
    }

    slide.src = images[index];
});

prev.addEventListener("click", function() {

    index--;

    if (index < 0) {
        index = images.length - 1;
    }

    slide.src = images[index];
});