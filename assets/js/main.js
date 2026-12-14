/* ============================================================
   Fad-X portfolio interactions. Vanilla JS, no dependencies.
   Deep-sea canvas, scramble titles, typing terminal,
   spotlight tiles, magnetic chips, dock state.
   All motion respects prefers-reduced-motion.
   ============================================================ */

(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- bioluminescent canvas ---------------- */

  var canvas = document.getElementById("deep");
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var motes = [];
    var w = 0, h = 0;

    function resize() {
      w = canvas.width = document.documentElement.clientWidth;
      h = canvas.height = window.innerHeight;
      var target = Math.min(90, Math.floor((w * h) / 22000));
      motes = [];
      for (var i = 0; i < target; i++) {
        motes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.8 + Math.random() * 2.4,
          vx: (Math.random() - 0.5) * 0.12,
          vy: -0.06 - Math.random() * 0.22,
          hue: Math.random() > 0.75 ? "56, 189, 248" : "45, 212, 191",
          a: 0.06 + Math.random() * 0.32,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < motes.length; i++) {
        var m = motes[i];
        m.x += m.vx;
        m.y += m.vy;
        if (m.y < -10) { m.y = h + 10; m.x = Math.random() * w; }
        if (m.x < -10) m.x = w + 10;
        if (m.x > w + 10) m.x = -10;
        var pulse = reduceMotion ? 1 : (0.72 + 0.28 * Math.sin(t / 900 + m.phase));
        var alpha = m.a * pulse;
        var g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 6);
        g.addColorStop(0, "rgba(" + m.hue + ", " + alpha + ")");
        g.addColorStop(1, "rgba(" + m.hue + ", 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r * 6, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    requestAnimationFrame(draw);
  }

  /* ---------------- scramble titles ---------------- */

  var GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#@$%&*";

  function scramble(el) {
    var final = el.getAttribute("data-final") || el.textContent;
    el.setAttribute("data-final", final);
    if (reduceMotion) { el.textContent = final; return; }
    var frame = 0;
    var total = final.length * 2.2;
    var timer = setInterval(function () {
      var out = "";
      for (var i = 0; i < final.length; i++) {
        if (final[i] === " " || final[i] === ":" || final[i] === "/") { out += final[i]; continue; }
        if (i < frame / 2.2) out += final[i];
        else out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      el.textContent = out;
      frame++;
      if (frame > total) { clearInterval(timer); el.textContent = final; }
    }, 28);
  }

  var scrambleEls = document.querySelectorAll("[data-scramble]");
  if ("IntersectionObserver" in window) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { scramble(e.target); so.unobserve(e.target); }
      });
    }, { threshold: 0.6 });
    scrambleEls.forEach(function (el) { so.observe(el); });
  }

  /* ---------------- terminal typing ---------------- */

  var typer = document.getElementById("typer");
  if (typer && !reduceMotion) {
    var lines = typer.querySelectorAll("[data-type-line]");
    var texts = [];
    lines.forEach(function (ln) { texts.push(ln.textContent); ln.textContent = ""; });
    var li = 0, ci = 0;
    function tick() {
      if (li >= lines.length) return;
      var line = lines[li];
      line.textContent = texts[li].slice(0, ++ci);
      if (ci >= texts[li].length) { li++; ci = 0; setTimeout(tick, 140); }
      else setTimeout(tick, 12 + Math.random() * 22);
    }
    setTimeout(tick, 450);
  }

  /* ---------------- spotlight tracking ---------------- */

  if (!reduceMotion) {
    document.querySelectorAll(".spotlight").forEach(function (el) {
      el.addEventListener("mousemove", function (ev) {
        var r = el.getBoundingClientRect();
        el.style.setProperty("--mx", (ev.clientX - r.left) + "px");
        el.style.setProperty("--my", (ev.clientY - r.top) + "px");
      });
    });
  }

  /* ---------------- magnetic chips ---------------- */

  if (!reduceMotion) {
    document.querySelectorAll(".chip--magnetic").forEach(function (el) {
      el.addEventListener("mousemove", function (ev) {
        var r = el.getBoundingClientRect();
        var dx = ev.clientX - (r.left + r.width / 2);
        var dy = ev.clientY - (r.top + r.height / 2);
        el.style.transform = "translate(" + (dx * 0.16) + "px," + (dy * 0.22) + "px)";
      });
      el.addEventListener("mouseleave", function () {
        el.style.transform = "";
      });
    });
  }

  /* ---------------- dock: menu + active section ---------------- */

  var toggle = document.querySelector(".dock__toggle");
  var menu = document.getElementById("dock-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      menu.classList.toggle("dock__links--open");
    });
    menu.addEventListener("click", function (ev) {
      if (ev.target.tagName === "A") {
        toggle.setAttribute("aria-expanded", "false");
        menu.classList.remove("dock__links--open");
      }
    });
  }

  var navLinks = document.querySelectorAll("[data-nav]");
  if (navLinks.length && "IntersectionObserver" in window) {
    var sections = {};
    navLinks.forEach(function (a) {
      var sec = document.getElementById(a.getAttribute("data-nav"));
      if (sec) sections[a.getAttribute("data-nav")] = a;
    });
    var no = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var link = sections[e.target.id];
        if (!link) return;
        if (e.isIntersecting) {
          navLinks.forEach(function (a) { a.classList.remove("is-active"); });
          link.classList.add("is-active");
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    Object.keys(sections).forEach(function (id) {
      no.observe(document.getElementById(id));
    });
  }

  /* ---------------- footer year ---------------- */

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
