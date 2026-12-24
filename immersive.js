/* Dreamforge spatial entry: fly-through, parallax, tilt, work scene. */
(function () {
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var zh = (document.documentElement.lang || "").indexOf("zh") === 0;
  document.body.classList.add("js");

  /* fly-through veil */
  if (!reduced) {
    var veil = document.createElement("div");
    veil.className = "space-veil";
    veil.innerHTML = '<div class="veil-word">' + (zh ? "造梦<em>工场</em>" : "DREAM<em>FORGE</em>") + "</div>";
    document.body.appendChild(veil);
    setTimeout(function () { veil.classList.add("lift"); }, 780);
    setTimeout(function () { veil.remove(); }, 1650);
  }

  /* internal links: dive out, then enter */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || reduced || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var href = a.getAttribute("href");
    if (!href || href.charAt(0) === "#" || /^(mailto:|tel:|https?:\/\/)/i.test(href)) return;
    if (!/\.html($|[?#])/.test(href) || a.hasAttribute("download")) return;
    e.preventDefault();
    document.body.classList.add("leaving");
    var spread = document.createElement("div");
    spread.className = "space-veil spread";
    document.body.appendChild(spread);
    requestAnimationFrame(function () { spread.classList.add("go"); });
    setTimeout(function () { window.location.href = href; }, 460);
  });

  /* hero parallax: whole stage tilts toward the pointer */
  var hero = document.querySelector(".hero");
  if (hero && !reduced && window.matchMedia("(pointer:fine)").matches) {
    var raf = null;
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - .5;
      var y = (e.clientY - r.top) / r.height - .5;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () {
        hero.style.setProperty("--hry", (x * 7).toFixed(2) + "deg");
        hero.style.setProperty("--hrx", (-y * 5).toFixed(2) + "deg");
      });
    });
    hero.addEventListener("pointerleave", function () {
      hero.style.setProperty("--hry", "0deg");
      hero.style.setProperty("--hrx", "0deg");
    });
  }

  /* card tilt + specular light follows pointer */
  if (!reduced && window.matchMedia("(pointer:fine)").matches) {
    document.querySelectorAll(".card:not(.hero), .work").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.setProperty("--mx", (x * 100) + "%");
        el.style.setProperty("--my", (y * 100) + "%");
        el.style.transform = "perspective(1100px) rotateX(" + ((.5 - y) * 5).toFixed(2) +
          "deg) rotateY(" + ((x - .5) * 6).toFixed(2) + "deg) translateY(-4px)";
      });
      el.addEventListener("pointerleave", function () { el.style.transform = ""; });
    });
  }

  /* scroll reveal through depth */
  var revealables = document.querySelectorAll(".reveal, .card, .work");
  if ("IntersectionObserver" in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: .08, rootMargin: "0px 0px -4% 0px" });
    revealables.forEach(function (el) { io.observe(el); });
    /* safety: never leave content hidden */
    setTimeout(function () {
      revealables.forEach(function (el) { el.classList.add("in"); });
    }, 3500);
  } else {
    revealables.forEach(function (el) { el.classList.add("in"); });
  }

  /* works: click a piece, dive into its scene */
  var works = document.querySelectorAll(".work");
  if (!works.length) return;
  var scene = document.createElement("div");
  scene.className = "space-scene";
  scene.setAttribute("role", "dialog");
  scene.setAttribute("aria-modal", "true");
  scene.innerHTML =
    '<button class="scene-close" type="button" aria-label="' + (zh ? "关闭" : "Close") + '">×</button>' +
    '<div class="scene-box"><div class="scene-frame"></div>' +
    '<div class="scene-cap"><h3></h3><p></p><div class="scene-spec"></div></div></div>';
  document.body.appendChild(scene);
  var frame = scene.querySelector(".scene-frame");
  var capT = scene.querySelector(".scene-cap h3");
  var capP = scene.querySelector(".scene-cap p");
  var capS = scene.querySelector(".scene-spec");
  var lastFocus = null;

  function openScene(work) {
    var video = work.querySelector("video");
    var img = work.querySelector(".thumb img");
    frame.innerHTML = "";
    if (video) {
      var src = video.querySelector("source");
      var v = document.createElement("video");
      v.controls = true; v.playsInline = true; v.autoplay = true;
      if (video.getAttribute("poster")) v.poster = video.getAttribute("poster");
      v.src = src ? src.getAttribute("src") : video.getAttribute("src");
      frame.appendChild(v);
    } else if (img) {
      var im = document.createElement("img");
      im.src = img.getAttribute("src"); im.alt = img.alt || "";
      frame.appendChild(im);
    } else return;
    var h = work.querySelector("h3"), p = work.querySelector(".body p"), s = work.querySelector(".spec");
    capT.textContent = h ? h.textContent : "";
    capP.textContent = p ? p.textContent : "";
    capS.textContent = s ? s.textContent : "";
    lastFocus = document.activeElement;
    scene.classList.add("open");
    document.body.style.overflow = "hidden";
    scene.querySelector(".scene-close").focus();
  }
  function closeScene() {
    var v = frame.querySelector("video");
    if (v) { v.pause(); v.removeAttribute("src"); v.load(); }
    frame.innerHTML = "";
    scene.classList.remove("open");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  scene.querySelector(".scene-close").addEventListener("click", closeScene);
  scene.addEventListener("click", function (e) {
    if (e.target === scene) closeScene();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && scene.classList.contains("open")) closeScene();
  });

  works.forEach(function (work) {
    var media = work.querySelector(".work-media, .thumb");
    if (!media) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "work-open";
    btn.setAttribute("aria-label", (zh ? "点开看：" : "Open: ") +
      ((work.querySelector("h3") || {}).textContent || ""));
    btn.innerHTML = "<span>" + (zh ? "▶ 点开看" : "▶ Open") + "</span>";
    btn.addEventListener("click", function () { openScene(work); });
    media.appendChild(btn);
  });

  if (/^#open=(\d+)$/.test(location.hash)) {
    var n = Math.min(parseInt(location.hash.slice(6), 10) || 1, works.length);
    setTimeout(function () { openScene(works[n - 1]); }, reduced ? 50 : 1000);
  }
})();
