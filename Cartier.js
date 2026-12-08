const images = [
  "img.cartier/1.jpg",
  "img.cartier/2.jpg",
  "img.cartier/3.jpg",
  "img.cartier/4.jpg",
  "img.cartier/5.jpg",
];

let current = 0;
const img = document.getElementById("gallery-img");

document.getElementById("next").onclick = function () {
  current++;

  if (current == images.length) {
    current = 0;
  }

  img.src = images[current];
};

document.getElementById("prev").onclick = function () {
  current--;

  if (current < 0) {
    current = images.length - 1;
  }

  img.src = images[current];
};