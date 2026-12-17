/* Shared UI: mobile nav toggle, current-page marking, confirm helper. */
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => nav.classList.toggle("open"));
  }
  const here = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".site-nav a").forEach(a => {
    if ((a.getAttribute("href") || "").split("/").pop() === here) {
      a.setAttribute("aria-current", "page");
    }
  });
});

function confirmAction(message) {
  return window.confirm(message);
}