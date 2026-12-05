// Typing Effect
const texts = ["Developer", "Student", "Learner", "Tech Enthusiast"];
let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type() {
  if (count === texts.length) count = 0;
  currentText = texts[count];
  letter = currentText.slice(0, ++index);

  document.getElementById("typed").textContent = letter;

  if (letter.length === currentText.length) {
    count++;
    index = 0;
    setTimeout(type, 1500);
  } else {
    setTimeout(type, 100);
  }
})();

// Active Nav on Scroll
const sections = document.querySelectorAll("section, header");
const navBtns = document.querySelectorAll(".nav-btn");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    if (scrollY >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navBtns.forEach(btn => {
    btn.classList.remove("active");
    if (btn.getAttribute("href") === "#" + current) {
      btn.classList.add("active");
    }
  });
});

// Year
document.getElementById("year").textContent = new Date().getFullYear();
