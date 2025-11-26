document.addEventListener("DOMContentLoaded", () => {
  const hero = document.querySelector(".hero-anim-wrapper");

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        hero.classList.add("active");
      }
    },
    { threshold: 0.5 }
  );

  observer.observe(hero);
});
