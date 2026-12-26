const cover = document.querySelector(".hero"),
  intro = cover.firstElementChild;
function fadeCover() {
  const motion =
    cover.offsetHeight > 0 && getComputedStyle(cover).position === "sticky";
  const t = motion ? Math.min(1, Math.max(0, scrollY / cover.offsetHeight)) : 0;
  intro.style.opacity = 1 - t * t;
  intro.style.transform = "translateY(" + -48 * t + "px)";
  cover.inert =
    motion && document.querySelector(".sheet").getBoundingClientRect().top <= 0;
}
addEventListener("scroll", fadeCover, { passive: true });
addEventListener("resize", fadeCover);
fadeCover();
