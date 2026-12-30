"use strict";
const menu = document.getElementById("menu");
const nav = document.getElementById("navigation");
const anchors = [...nav.querySelectorAll("[data-nav]")];
menu.hidden = false;
function toggleMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
}
menu.addEventListener("click", () => {
  const open = !nav.classList.contains("open");
  toggleMenu(open);
  if (open) anchors[0].focus({preventScroll:true});
});
window.matchMedia("(max-width: 820px)").addEventListener("change", () => toggleMenu(false));
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener("focusin", event => {
  if (!menu.contains(event.target) && !nav.contains(event.target)) toggleMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    toggleMenu(false);
    menu.focus();
  }
});
const sections = anchors.map(link => document.getElementById(link.dataset.nav));
if (sections.every(Boolean)) {
  let last = -1;
  function updateNav() {
    let current = 0;
    sections.forEach((section,i) => {
      if (section.getBoundingClientRect().top <= 100) current = i;
    });
    if (window.scrollY + innerHeight >= document.documentElement.scrollHeight - 4)
      current = sections.length - 1;
    if (last === current) return;
    last = current;
    anchors.forEach((link,i) => {
      link.classList.toggle("active", i === current);
      if (i === current) link.setAttribute("aria-current","location");
      else link.removeAttribute("aria-current");
    });
  }
  updateNav();
  window.addEventListener("scroll", updateNav, {passive:true});
  window.addEventListener("resize", updateNav);
}
const dialog = document.querySelector("dialog");
if (dialog && dialog.showModal) {
  const cards = [...document.querySelectorAll(".track")];
  const [prev,next] = dialog.querySelectorAll(".arrows button");
  const photo = document.getElementById("map-image");
  let index = 0;
  function display(i) {
    index = (i + cards.length) % cards.length;
    const card = cards[index];
    const name = card.querySelector(".map-name").textContent;
    photo.src = card.href;
    photo.alt = "Driver view of " + name;
    document.getElementById("map-title").textContent = name;
    document.getElementById("tip").textContent = card.dataset.tip;
  }
  cards.forEach((card,i) => card.addEventListener("click", e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    display(i);
    dialog.showModal();
  }));
  prev.onclick = () => display(index-1);
  next.onclick = () => display(index+1);
  dialog.querySelector(".dismiss").onclick = () => dialog.close();
  dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
  dialog.onkeydown = e => {
    if (e.key === "ArrowLeft") display(index-1);
    if (e.key === "ArrowRight") display(index+1);
  };
}
