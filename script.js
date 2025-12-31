const toggle = document.getElementById('themeToggle');
const icon = document.getElementById('themeIcon');

const themeSwitch = document.getElementById("themeSwitch");

// Detect current page
const isDarkPage = window.location.pathname.includes("dark.html");

// Set the toggle state based on the current page
themeSwitch.checked = isDarkPage;

// When toggled, go to the other version
themeSwitch.addEventListener("change", () => {
    if (themeSwitch.checked) {
        window.location.href = "dark.html";
    } else {
        window.location.href = "index.html";
    }
});


const animatedTexts = document.querySelectorAll('.hidden-left, .hidden-right, .fade-hidden, .hidden-bottom');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show', 'fade-show');
      // Uncomment next line if you only want it to animate once
      // observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

animatedTexts.forEach(el => observer.observe(el));
