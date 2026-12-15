// Footer year: updates itself, nothing to edit.
document.getElementById("year").textContent = new Date().getFullYear();

// Highlights the nav link of the section you are reading.
// To remove this feature, delete everything below this line.
const links = document.querySelectorAll(".nav a");
const sections = [...links].map(a => document.querySelector(a.getAttribute("href")));
const watcher = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
    }
  });
}, { rootMargin: "-30% 0px -60% 0px" });
sections.forEach(s => s && watcher.observe(s));
