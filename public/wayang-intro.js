/*!
 * wayang-intro.js
 * Pembuka gunungan/kayon wayang + burung terbang untuk template undangan.
 * Pasang: <script src="./wayang-intro.js"></script> tepat sebelum </body>
 */
(function () {
  // ====== Pengaturan (boleh diubah) ======
  var CFG = {
    caption: "Sugeng Rawuh",   // tulisan di bawah gunungan
    holdMs: 2100,              // lama gunungan goyang sebelum terbelah
    openMs: 1900,              // lama gunungan membuka
    birds: true,               // burung terbang
    birdEveryMs: 3400,         // jeda munculnya burung
    maxBirds: 6
  };

  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ====== CSS ======
  var css = `
#wy{position:fixed;inset:0;z-index:2000;overflow:hidden;animation:wyfade .5s ease both}
@keyframes wyfade{from{opacity:0}to{opacity:1}}
#wy .p{position:absolute;top:0;bottom:0;width:50%;overflow:hidden;background-color:#1c0f09;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='90' viewBox='0 0 90 90' fill='none' stroke='%23d9ae55' stroke-opacity='.18' stroke-width='1.2'%3E%3Cellipse cx='45' cy='22' rx='11' ry='20'/%3E%3Cellipse cx='45' cy='68' rx='11' ry='20'/%3E%3Cellipse cx='22' cy='45' rx='20' ry='11'/%3E%3Cellipse cx='68' cy='45' rx='20' ry='11'/%3E%3Ccircle cx='45' cy='45' r='3'/%3E%3C/svg%3E");
  transition:transform ${CFG.openMs}ms cubic-bezier(.76,0,.24,1)}
#wy .p.l{left:0;border-right:2px solid rgba(217,174,85,.55)}
#wy .p.r{right:0;background-position:calc(-50vw) 0;border-left:2px solid rgba(217,174,85,.55)}
#wy.split .p.l{transform:translateX(-101%)}
#wy.split .p.r{transform:translateX(101%)}
#wy{--kw:min(80vw,330px)}
#wy svg.k{position:absolute;top:50%;width:var(--kw);height:calc(var(--kw)*1.5);margin-top:calc(var(--kw)*-.75);
  transform-origin:50% 100%;
  animation:wysway ${CFG.holdMs}ms ease-in-out both,wyglow 1s ease-in-out infinite alternate}
#wy .p.l svg.k{right:calc(var(--kw)/-2)}
#wy .p.r svg.k{left:calc(var(--kw)/-2)}
@keyframes wysway{
  0%{transform:translateY(50px) scale(.88);opacity:0}
  16%{transform:none;opacity:1}
  32%{transform:rotate(-7deg)}
  52%{transform:rotate(7deg)}
  72%{transform:rotate(-4deg)}
  88%{transform:rotate(2deg)}
  100%{transform:none;opacity:1}}
@keyframes wyglow{from{filter:drop-shadow(0 0 6px rgba(217,174,85,.35))}to{filter:drop-shadow(0 0 22px rgba(240,207,133,.85))}}
#wy .cap{position:absolute;left:0;right:0;bottom:8vh;text-align:center;color:#d9ae55;
  font:700 clamp(1.3rem,6vw,2rem)/1.2 "Cinzel Decorative",Georgia,serif;letter-spacing:.08em;
  opacity:0;animation:wycap ${CFG.holdMs + 200}ms ease both}
@keyframes wycap{0%,15%{opacity:0;transform:translateY(10px)}35%,82%{opacity:1;transform:none}100%{opacity:0}}
.wy-mini{display:block;width:44px;height:66px;margin:0 auto 1rem;transform-origin:50% 100%;
  animation:wymini 5s ease-in-out infinite,wyglow 2.4s ease-in-out infinite alternate}
@keyframes wymini{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
#wy-sky{position:fixed;inset:0;z-index:2001;pointer-events:none;overflow:hidden}
.wy-bird{position:absolute;left:0;top:0;will-change:transform;filter:drop-shadow(0 1px 2px rgba(0,0,0,.35))}
.wy-bird .w{transform-origin:28px 22px;animation:wyflap .45s ease-in-out infinite alternate}
.wy-bird .w2{opacity:.75;animation-delay:-.12s}
@keyframes wyflap{from{transform:rotate(18deg) scaleY(.7)}to{transform:rotate(-24deg) scaleY(1.05)}}
@media (prefers-reduced-motion:reduce){#wy,#wy *,.wy-mini{animation:none!important}#wy .p{transition-duration:.01ms}}
`;
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var fl = document.createElement("link");
  fl.rel = "stylesheet";
  fl.href = "https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700&display=swap";
  document.head.appendChild(fl);

  // ====== Gunungan / kayon ======
  var KAYON =
    '<svg class="k" viewBox="0 0 200 300" fill="none" stroke="#d9ae55" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M100 6C128 50 190 100 186 170C183 230 152 262 132 268H68C48 262 17 230 14 170C10 100 72 50 100 6Z" fill="#5c1a14" fill-opacity=".92"/>' +
    '<path d="M100 30C120 68 168 108 165 168C162 214 140 242 100 250C60 242 38 214 35 168C32 108 80 68 100 30Z" stroke-width="1.5"/>' +
    '<path d="M100 44V250" stroke-width="2"/>' +
    '<path d="M100 110C78 98 62 116 76 128C86 136 100 128 100 122M100 110C122 98 138 116 124 128C114 136 100 128 100 122" stroke-width="1.6"/>' +
    '<path d="M100 160C76 148 56 168 72 182C84 192 100 182 100 174M100 160C124 148 144 168 128 182C116 192 100 182 100 174" stroke-width="1.6"/>' +
    '<path d="M100 208C86 202 76 212 84 220C90 225 100 220 100 215M100 208C114 202 124 212 116 220C110 225 100 220 100 215" stroke-width="1.4"/>' +
    '<circle cx="100" cy="30" r="4" fill="#d9ae55"/>' +
    '<circle cx="56" cy="150" r="2.2" fill="#d9ae55"/><circle cx="144" cy="150" r="2.2" fill="#d9ae55"/>' +
    '<circle cx="72" cy="98" r="2.2" fill="#d9ae55"/><circle cx="128" cy="98" r="2.2" fill="#d9ae55"/>' +
    '<path d="M60 268H140V296H60Z" fill="#3a0f0c" fill-opacity=".95"/>' +
    '<path d="M88 296V284C88 274 112 274 112 284V296" stroke-width="1.6"/>' +
    '</svg>';

  // Kayon kecil di halaman "The Wedding Of"
  function addMini() {
    var box = document.querySelector("#welcome .flex-column");
    if (!box || box.querySelector(".wy-mini")) return;
    var d = document.createElement("div");
    d.innerHTML = KAYON.replace('class="k"', 'class="wy-mini"');
    box.insertBefore(d.firstChild, box.firstChild);
  }

  // ====== Pembuka wayang ======
  var played = false;
  function play() {
    if (played) return;
    played = true;
    var el = document.createElement("div");
    el.id = "wy";
    el.innerHTML =
      '<div class="p l">' + KAYON + '</div>' +
      '<div class="p r">' + KAYON + '</div>' +
      '<div class="cap">' + CFG.caption + '</div>';
    document.body.appendChild(el);
    var hold = reduce ? 300 : CFG.holdMs;
    setTimeout(function () { el.classList.add("split"); }, hold);
    setTimeout(function () { el.remove(); }, hold + CFG.openMs + 150);
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("#welcome button");
    if (b) play();
  }, true);

  // ====== Burung ======
  var BIRD =
    '<svg class="wy-bird" viewBox="0 0 70 40" aria-hidden="true">' +
    '<path class="w w2" d="M26 21Q24 2 44 0Q36 10 36 22Z" fill="#a8802f"/>' +
    '<path d="M8 24Q22 15 38 20Q46 22 52 18L60 21L52 25Q46 30 32 29Q18 31 8 24Z" fill="#d9ae55"/>' +
    '<path d="M10 23L0 17L3 26Z" fill="#a8802f"/><circle cx="50" cy="20" r="1.4" fill="#1c0f09"/>' +
    '<path class="w" d="M28 22Q28 2 50 3Q40 12 38 23Z" fill="#f0cf85"/></svg>';

  var sky;
  function spawnBird() {
    if (document.hidden || sky.children.length >= CFG.maxBirds) return;
    var w = innerWidth, h = innerHeight, rtl = Math.random() < .35;
    var y1 = 40 + Math.random() * h * .6, y2 = y1 + (Math.random() * 160 - 80);
    var s = .5 + Math.random() * .8, dur = 9000 + Math.random() * 8000;
    var t = document.createElement("div");
    t.innerHTML = BIRD;
    var b = t.firstChild;
    b.style.width = (64 * s) + "px";
    b.querySelectorAll(".w").forEach(function (n) { n.style.animationDuration = (.35 + Math.random() * .3) + "s"; });
    sky.appendChild(b);
    var x0 = rtl ? w + 80 : -100, x1 = rtl ? -100 : w + 80, f = rtl ? " scaleX(-1)" : "";
    var a = b.animate([
      { transform: "translate(" + x0 + "px," + y1 + "px)" + f },
      { transform: "translate(" + (x0 + (x1 - x0) / 2) + "px," + ((y1 + y2) / 2 - 30) + "px)" + f, offset: .5 },
      { transform: "translate(" + x1 + "px," + y2 + "px)" + f }
    ], { duration: dur, easing: "ease-in-out" });
    a.onfinish = function () { b.remove(); };
  }

  function init() {
    addMini();
    if (CFG.birds && !reduce) {
      sky = document.createElement("div");
      sky.id = "wy-sky";
      document.body.appendChild(sky);
      setTimeout(spawnBird, 1200);
      setTimeout(spawnBird, 2600);
      setInterval(spawnBird, CFG.birdEveryMs);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
