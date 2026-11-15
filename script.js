// The liquid blob is positioned with CSS :has() and hover/focus selectors.
// This file adds a small touch-friendly active state for mobile devices.
const links = document.querySelectorAll(".nav-link");

links.forEach(link => {
  link.addEventListener("click", event => {
    // Keep this demo on the current page while showing the selected menu item.
    event.preventDefault();
    links.forEach(item => item.classList.remove("selected"));
    link.classList.add("selected");
  });
});