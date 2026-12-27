/* A slowly drifting network behind the home page hero, and home and CV sections that fade up as they scroll into view.
   Both stay still for visitors who prefer reduced motion. */
(function () {
  var root = document.documentElement;
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Fade up on scroll */
  var items = document.querySelectorAll(".home-section .section-title, .home-section .card, .home-section h2, .home-section li, .home-section .more-link, .cv-section h2, .cv-section h3, .cv-section h4, .cv-section li, .cv-key");
  if (!still && "IntersectionObserver" in window) {
    root.classList.add("has-reveal");
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); seen.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) { el.classList.add("reveal"); seen.observe(el); });
  }

  /* 2. Drifting network in the hero */
  var cv = document.querySelector(".hero__net");
  if (!cv || !cv.getContext) return;
  var cx = cv.getContext("2d"), pts = [], W = 0, H = 0, raf = 0, visible = true, LINK = 130;
  function size() {
    var r = cv.getBoundingClientRect(), p = window.devicePixelRatio || 1;
    var w = r.width, h = r.height;
    if (w === W && h === H) return false; /* nothing changed (e.g. a phone's address bar hiding) */
    var sx = W ? w / W : 1, sy = H ? h / H : 1;
    W = w; H = h;
    cv.width = Math.round(W * p); cv.height = Math.round(H * p);
    cx.setTransform(p, 0, 0, p, 0, 0);
    /* keep the existing nodes where they are (scaled to the new size), then add or drop a few */
    pts.forEach(function (a) { a.x *= sx; a.y *= sy; });
    var n = Math.min(70, Math.round(W * H / 16000));
    while (pts.length < n) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.18, vy: (Math.random() - 0.5) * 0.18 });
    pts.length = n;
    return true;
  }
  function draw() {
    var color = getComputedStyle(cv).color, dark = root.getAttribute("data-theme") === "dark";
    cx.clearRect(0, 0, W, H);
    cx.strokeStyle = color; cx.fillStyle = color; cx.lineWidth = 1;
    for (var i = 0; i < pts.length; i++) {
      var a = pts[i];
      if (!still) {
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > W) a.vx *= -1;
        if (a.y < 0 || a.y > H) a.vy *= -1;
      }
    }
    for (i = 0; i < pts.length; i++) {
      for (var j = i + 1; j < pts.length; j++) {
        var b = pts[j], d = Math.hypot(pts[i].x - b.x, pts[i].y - b.y);
        if (d < LINK) {
          cx.globalAlpha = (1 - d / LINK) * (dark ? 0.26 : 0.2);
          cx.beginPath(); cx.moveTo(pts[i].x, pts[i].y); cx.lineTo(b.x, b.y); cx.stroke();
        }
      }
    }
    cx.globalAlpha = dark ? 0.34 : 0.28;
    for (i = 0; i < pts.length; i++) { cx.beginPath(); cx.arc(pts[i].x, pts[i].y, 2.4, 0, 7); cx.fill(); }
    if (!still && visible) raf = requestAnimationFrame(draw);
  }
  size(); draw();
  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      if (size() && (still || !visible)) draw(); /* a running animation picks up the new size by itself */
    }, 200);
  });
  /* Pause while the hero is scrolled out of view */
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) draw();
    }).observe(cv);
  }
  /* Redraw when the system switches between light and dark */
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () { if (still) setTimeout(draw, 50); });
})();
