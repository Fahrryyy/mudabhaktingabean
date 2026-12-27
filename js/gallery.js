const shots = [...document.querySelectorAll(".shot")];
const box = document.querySelector(".lightbox");
let current = 0;

function show(index) {
  current = (index + shots.length) % shots.length;
  box
    .querySelector(".stage")
    .replaceChildren(shots[current].querySelector("svg").cloneNode(true));
  box.querySelector("p").textContent = shots[current].dataset.caption;
}
shots.forEach((shot, i) =>
  shot.addEventListener("click", () => {
    show(i);
    box.showModal();
  }),
);
box
  .querySelectorAll("[data-step]")
  .forEach((b) =>
    b.addEventListener("click", () => show(current + Number(b.dataset.step))),
  );
box.querySelector("[data-close]").addEventListener("click", () => box.close());
box.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") show(current + 1);
  if (e.key === "ArrowLeft") show(current - 1);
});
