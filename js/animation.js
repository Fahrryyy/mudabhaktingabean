document.documentElement.classList.add("js");
const revealer = new IntersectionObserver(
  (entries) => {
    entries
      .filter((e) => e.isIntersecting)
      .forEach((e) => {
        e.target.classList.add("seen");
        revealer.unobserve(e.target);
      });
  },
  { threshold: 0.12 },
);
document.querySelectorAll(".reveal").forEach((el) => revealer.observe(el));

const spy = new IntersectionObserver(
  (entries) => {
    entries
      .filter((e) => e.isIntersecting)
      .forEach((e) => {
        document.querySelectorAll(".menu a:not(.btn)").forEach((a) => {
          if (a.hash === `#${e.target.id}`)
            a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
  },
  { rootMargin: "-45% 0px -50%" },
);
document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));
