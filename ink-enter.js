/* Dreamforge ink entry: page reveal, link ink-spread, work ink scene. */
(function () {
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var zh = (document.documentElement.lang || "").indexOf("zh") === 0;
  var MOUNTAINS =
    '<svg viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' +
    '<defs><filter id="vb" x="-5%" y="-5%" width="110%" height="110%">' +
    '<feTurbulence type="fractalNoise" baseFrequency="0.012 0.09" numOctaves="3" seed="7" result="n"/>' +
    '<feDisplacementMap in="SourceGraphic" in2="n" scale="26"/></filter>' +
    '<filter id="vs"><feGaussianBlur stdDeviation="6"/></filter></defs>' +
    '<g filter="url(#vb)">' +
    '<path d="M-40 420 L120 300 Q260 210 380 268 Q500 150 640 226 Q780 120 920 208 Q1060 140 1190 232 Q1330 180 1480 260 L1480 420 Z" fill="#43584c" opacity=".18"/>' +
    '<path d="M-40 420 L180 336 Q330 248 470 312 Q620 216 760 300 Q900 228 1040 316 Q1200 252 1480 340 L1480 420 Z" fill="#2e3d34" opacity=".28"/>' +
    '<path d="M-40 420 L260 372 Q430 300 590 360 Q760 292 920 362 Q1100 310 1480 386 L1480 420 Z" fill="#23231f" opacity=".5"/></g>' +
    '<g filter="url(#vs)" fill="#f7f2e4"><ellipse cx="360" cy="318" rx="420" ry="26" opacity=".5"/>' +
    '<ellipse cx="1020" cy="272" rx="480" ry="30" opacity=".45"/></g>' +
    '<g stroke="#23231f" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".5">' +
    '<path d="M1018 118 q10-9 20 0 q10-9 20 0"/><path d="M1086 146 q8-7 16 0 q8-7 16 0"/></g></svg>';

  /* --- page entry: ink veil lifts --- */
  if (!reduced) {
    var veil = document.createElement("div");
    veil.className = "ink-veil";
    veil.innerHTML = MOUNTAINS +
      '<div style="position:relative;text-align:center"><div class="veil-word">' +
      (zh ? "造梦工场" : "DREAMFORGE") + '</div><div class="veil-seal" style="margin-left:auto;margin-right:auto">' +
      (zh ? "造<br>梦" : "DF") + "</div></div>";
    document.body.appendChild(veil);
    document.body.classList.add("ink-in");
    requestAnimationFrame(function () {
      setTimeout(function () { veil.classList.add("lift"); }, 420);
      setTimeout(function () { veil.remove(); }, 1750);
    });
  }

  /* --- internal links: ink spreads from the click, then enter --- */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || reduced || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var href = a.getAttribute("href");
    if (!href || href.charAt(0) === "#" || /^(mailto:|tel:|https?:\/\/)/i.test(href)) return;
    if (!/\.html($|[?#])/.test(href)) return;
    e.preventDefault();
    var spread = document.createElement("div");
    spread.className = "ink-veil spread";
    spread.style.setProperty("--x", e.clientX + "px");
    spread.style.setProperty("--y", e.clientY + "px");
    document.body.appendChild(spread);
    requestAnimationFrame(function () { spread.classList.add("go"); });
    setTimeout(function () { window.location.href = href; }, 660);
  });

  /* --- works: click a piece, enter its ink scene --- */
  var works = document.querySelectorAll(".work");
  if (!works.length) return;
  var scene = document.createElement("div");
  scene.className = "ink-scene";
  scene.setAttribute("role", "dialog");
  scene.setAttribute("aria-modal", "true");
  scene.innerHTML =
    '<div class="scene-bg">' + MOUNTAINS +
    '<div class="scene-mist" style="top:34%"></div><div class="scene-mist" style="top:58%"></div></div>' +
    '<div class="scene-rail">' + (zh ? "造梦工场 · 作品" : "DREAMFORGE · WORKS") + "</div>" +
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
    if (e.target === scene || e.target.classList.contains("scene-bg") ||
        e.target.classList.contains("scene-box")) closeScene();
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
    btn.innerHTML = "<span>" + (zh ? "点开看" : "Open") + "</span>";
    btn.addEventListener("click", function () { openScene(work); });
    media.appendChild(btn);
  });

  /* deep link / screenshot check: #open=1 opens the first piece */
  if (/^#open=(\d+)$/.test(location.hash)) {
    var n = Math.min(parseInt(location.hash.slice(6), 10) || 1, works.length);
    setTimeout(function () { openScene(works[n - 1]); }, reduced ? 50 : 900);
  }
})();
