const yearEl = document.getElementById("year");
const dateEl = document.getElementById("today-date");

if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

if (dateEl) {
  dateEl.textContent = new Date().toLocaleDateString(undefined, {
    year: "numeric",
    month: "short"
  });
}

const revealItems = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (!entry.isIntersecting) {
        return;
      }

      entry.target.style.animationDelay = `${Math.min(index * 75, 300)}ms`;
      entry.target.classList.add("in-view");
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.16
  }
);

revealItems.forEach((item) => observer.observe(item));
