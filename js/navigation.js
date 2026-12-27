const header = document.querySelector(".header");
const burger = document.querySelector(".burger");
const dropdown = document.querySelector(".dropdown");
const toggle = dropdown.querySelector(".dropdown-toggle");

function setDropdown(open) {
  dropdown.classList.toggle("show", open);
  toggle.setAttribute("aria-expanded", open);
}
function setMenu(open) {
  header.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  if (!open) setDropdown(false);
}
const onScroll = () => header.classList.toggle("solid", window.scrollY > 80);

burger.addEventListener("click", () =>
  setMenu(!header.classList.contains("open")),
);
toggle.addEventListener("click", () =>
  setDropdown(!dropdown.classList.contains("show")),
);
document.addEventListener("click", (e) => {
  if (e.target.closest("a")) setMenu(false);
  else if (!dropdown.contains(e.target)) setDropdown(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
