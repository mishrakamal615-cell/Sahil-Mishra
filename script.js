// script.js
const colors = [
  "linear-gradient(45deg, #ff6b6b, #f06595)",
  "linear-gradient(45deg, #5f27cd, #48dbfb)",
  "linear-gradient(45deg, #1dd1a1, #10ac84)",
  "linear-gradient(45deg, #ff9f43, #ee5253)",
  "linear-gradient(45deg, #2e86de, #341f97)"
];

let i = 0;

function changeBackground() {
  document.body.style.background = colors[i];
  i = (i + 1) % colors.length;
}

setInterval(changeBackground, 3000);
changeBackground();
