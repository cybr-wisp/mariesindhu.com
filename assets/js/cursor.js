(() => {
  const root = document.documentElement,
    ring = document.querySelector("#ring"),
    dot = document.querySelector("#trail");
  const enabled = matchMedia(
    "(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
  );
  let x, y, u, v, frame, last;
  const move = (el, a, b) =>
    (el.style.transform = "translate3d(" + a + "px," + b + "px,0)");
  function stop() {
    root.classList.remove("tracking");
    cancelAnimationFrame(frame);
    frame = 0;
  }
  function tick(t) {
    const k = 1 - Math.exp(-Math.max(1, t - last) / 70);
    last = t;
    u += (x - u) * k;
    v += (y - v) * k;
    if (Math.hypot(x - u, y - v) < 0.12) {
      u = x;
      v = y;
      frame = 0;
    } else frame = requestAnimationFrame(tick);
    move(dot, u, v);
  }
  window.addEventListener("pointermove", (e) => {
    if (!enabled.matches || e.pointerType !== "mouse") return stop();
    x = e.clientX;
    y = e.clientY;
    move(ring, x, y);
    if (!root.classList.contains("tracking")) {
      move(dot, (u = x), (v = y));
      root.classList.add("tracking");
    }
    if (!frame) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  });
  root.addEventListener("pointerleave", stop);
  window.addEventListener("blur", stop);
  enabled.addEventListener("change", stop);
})();
