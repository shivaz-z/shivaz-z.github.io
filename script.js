// Typing effect
const words = ["Developer", "Student", "Learner", "Tech Enthusiast"];
let i = 0, j = 0, isDeleting = false;
const el = document.getElementById("typed-text");

function type() {
  const current = words[i];
  if (isDeleting) {
    el.textContent = current.substring(0, j - 1);
    j--;
  } else {
    el.textContent = current.substring(0, j + 1);
    j++;
  }

  if (!isDeleting && j === current.length) {
    isDeleting = true;
    setTimeout(type, 1500);
  } else if (isDeleting && j === 0) {
    isDeleting = false;
    i = (i + 1) % words.length;
    setTimeout(type, 400);
  } else {
    setTimeout(type, isDeleting ? 50 : 90);
  }
}
type();

// Active nav
const sections = document.querySelectorAll("section, header");
const navBtns = document.querySelectorAll(".nav-btn");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(sec => {
    if (scrollY >= sec.offsetTop - 180) current = sec.id;
  });
  navBtns.forEach(btn => {
    btn.classList.remove("active");
    if (btn.getAttribute("href") === "#" + current) btn.classList.add("active");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
