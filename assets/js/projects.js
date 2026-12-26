// The examples use synthetic data so that no illustration reads as a benchmark.
document.querySelectorAll(".case").forEach((page, i) => {
  const control = page.querySelector("input"),
    svg = page.querySelector("svg");
  function draw() {
    const p = Number(control.value) / 100;
    let art = "";
    function line(points, opacity = 1, width = 2) {
      art +=
        '<polyline fill="none" stroke="currentColor" stroke-width="' +
        width +
        '" opacity="' +
        opacity +
        '" points="' +
        points.join(" ") +
        '"/>';
    }
    const series = (n, f) =>
      Array.from({ length: n }, (_, j) => f(j / (n - 1), j));
    for (let k = 0; k < 5; k++)
      line(["0," + (18 + k * 42), "400," + (18 + k * 42)], 0.15, 1);
    if (i === 0) {
      for (const [m, w] of [
        [0.43, 0.21],
        [0.43 + 0.18 * p, 0.21 - 0.139 * p],
      ])
        line(
          series(151, (t) => [
            400 * t,
            186 - (11 / w) * Math.exp(-0.5 * ((t - m) / w) ** 2),
          ]),
          w === 0.21 ? 0.44 : 1,
        );
    } else if (i === 1) {
      for (const a of [0, 1])
        line(
          series(17, (t, j) => [
            400 * t,
            176 - 32 * a - (a ? 11 : 18) * Math.floor(j / 2),
          ]).flatMap(([x, y], j) => [
            [x, y],
            [x + 25, y],
          ]),
          a ? 0.5 : 1,
        );
      line(
        [
          [p * 396 + 2, 8],
          [p * 396 + 2, 192],
        ],
        1,
        1,
      );
    } else if (i === 2) {
      for (let k = 1; k <= 6; k++) {
        let queue = 0;
        line(
          series(120, (t) => {
            queue = Math.max(
              0,
              queue + (t > 0.18 && t < 0.48 ? ((0.35 + p * 4) * k) / 6 : -1.95),
            );
            return [400 * t, 186 - queue];
          }),
          k / 6,
        );
      }
    } else if (i === 3) {
      const path = (t) => 104 - 49 * Math.sin(7 * t) - 15 * Math.cos(12 * t);
      line(series(120, (t) => [400 * t, path(t)]));
      series(
        36,
        (t, j) =>
          (art +=
            '<circle cx="' +
            (4 + 392 * t) +
            '" cy="' +
            (path(t) + p * 35 * Math.sin(j * 39.7)) +
            '" r="3" fill="currentColor"/>'),
      );
    } else {
      art = "";
      const x = (v) => 48 + 338 * v;
      const text = (a, b, t) =>
        (art +=
          '<text x="' +
          a +
          '" y="' +
          b +
          '" font-size="12" fill="#50535a">' +
          t +
          "</text>");
      [0, 0.25, 0.5, 0.75, 1].forEach((v) => {
        line(
          [
            [x(v), 4],
            [x(v), 174],
          ],
          0.12,
          1,
        );
        text(x(v) - 6, 196, v);
      });
      let flips = 0;
      [
        [0.18, 0.24],
        [0.47, 0.31],
        [0.42, 0.57],
        [0.68, 0.45],
        [0.79, 0.65],
        [0.86, 0.92],
      ].forEach(([a, b], j) => {
        let y = 16 + j * 29,
          flip = a >= p != b >= p;
        flips += Number(flip);
        text(4, y + 4, "T0" + (j + 1));
        line(
          [
            [x(a), y],
            [x(b), y],
          ],
          flip ? 1 : 0.4,
          2,
        );
        for (const v of [a, b])
          art +=
            '<circle cx="' +
            x(v) +
            '" cy="' +
            y +
            '" r="4.7" fill="' +
            (v === a ? "#f8f8f5" : "currentColor") +
            '" stroke="currentColor" stroke-width="1.6"/>';
      });
      art +=
        '<path d="M' +
        x(p) +
        ' 0v176" stroke="#151515" stroke-dasharray="4 4"/>';
      page.querySelector("output").textContent =
        p.toFixed(2) + " · " + flips + " of 6 labels change";
    }
    svg.innerHTML = art;
  }
  control.addEventListener("input", draw);
  draw();
});
function routeCase() {
  const page = document.querySelector(".case:target");
  if (page) {
    document.title = page.querySelector("h1").innerText + " | Marie Sindhu";
    page.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  } else document.title = "Marie Sindhu — Personal archive";
  fadeCover();
}
addEventListener("hashchange", routeCase);
routeCase();
