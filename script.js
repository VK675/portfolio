// Edit your data here. The projects themselves live in projects.js.
const CONFIG = {
  github: "https://github.com/VK675",
  linkedin: "https://www.linkedin.com/in/valerii-kravcenko-402240407/",
  email: "valeriikravchenko6@gmail.com",
};

// "The work": the order of the tiles and their size (xl, l, m or s).
// xl + l share the first row, two h the second, three m the third, four s the last.
const WORK = [
  { id: "eu-explorer", size: "xl" },
  { id: "sunny", size: "l" },
  { id: "wrath", size: "h" },
  { id: "jitterforge", size: "h" },
  { id: "escomusic", size: "m" },
  { id: "tutoria-trip", size: "m" },
  { id: "sweetdreams", size: "m" },
  { id: "folio", size: "s", icon: true }, // its picture is an app icon, so it sits in the middle
  { id: "pipilabu", size: "s" },
  { id: "yummly", size: "s" },
  { id: "escotech", size: "s" }, // no screenshot: the tile shows its tools' icons
];

// "Tools": the pyramid, top row first. Second value = file name in /icons (from devicon.dev).
const PYRAMID = [
  { tier: "Deploy", items: [["Vercel", "vercel-original"]] },
  { tier: "Mobile & cloud", items: [["Android", "android-original"], ["Compose", "jetpackcompose-original"], ["Firebase", "firebase-original"], ["Supabase", "supabase-original"]] },
  { tier: "Frameworks & data", items: [["React", "react-original"], ["Three.js", "threejs-original"], ["Node.js", "nodejs-original"], [".NET", "dot-net-original"], ["PostgreSQL", "postgresql-original"], ["SQLite", "sqlite-original"]] },
  { tier: "Languages & tools", items: [["HTML", "html5-original"], ["CSS", "css3-original"], ["JavaScript", "javascript-original"], ["C#", "csharp-original"], ["Kotlin", "kotlin-original"], ["Git", "git-original"], ["GitHub", "github-original"]] },
];

// The stack's icons for a project without a screenshot (EscoTech)
const STACK_ICONS = { Kotlin: "kotlin-original", Firebase: "firebase-original", Android: "android-original" };

const LANGUAGES = [
  ["Ukrainian", "native"], ["Russian", "native"], ["Romanian", "native"], ["Portuguese", "B1–B2"], ["English", "B1"],
];

// ---------------------------------------------------------------- render
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

$("#year").textContent = new Date().getFullYear();
$$("[data-email-link]").forEach((a) => { a.href = `mailto:${CONFIG.email}`; });
$$("[data-github]").forEach((a) => { a.href = CONFIG.github; });
$$("[data-linkedin]").forEach((a) => { a.href = CONFIG.linkedin; });

// One tile per project. The title link covers the whole tile; "Visit the site" and "Code" sit above it.
$("#bento").innerHTML = WORK.map(({ id, size, icon }) => {
  const p = PROJECTS.find((x) => x.id === id);
  const status = p.status === "Private repo" ? ["priv", "Private"] : p.status === "In progress" ? ["wip", "In progress"] : ["live", "Live"];
  const links = [
    p.demo ? `<a class="link" href="${p.demo}" target="_blank" rel="noopener">Visit the site</a>` : "",
    p.download ? `<a class="link" href="${p.download}">Get the APK</a>` : "",
    p.github ? `<a class="link" href="${p.github}" target="_blank" rel="noopener">Code</a>` : "",
  ].join("");
  let picture;
  if (!p.image) {
    const icons = p.stack.split(",").map((t) => STACK_ICONS[t.trim()]).filter(Boolean);
    picture = `<div class="tile-icons">${icons.map((i) => `<span><img src="icons/${i}.svg" alt="" width="32" height="32"></span>`).join("")}</div>`;
  } else if (icon) {
    picture = `<div class="tile-appicon"><img src="${p.image}" alt="" loading="lazy"></div>`;
  } else {
    picture = `<div class="tile-shot"><img src="${p.image}" alt="${p.title}, screenshot" loading="lazy"></div>`;
  }
  return `
  <article class="tile tile--${size}">
    <span class="status status--${status[0]}">${status[1]}</span>
    <h3><a class="tile-link" href="project.html?id=${p.id}">${p.title}</a></h3>
    <p>${p.blurb}</p>
    ${size === "s" ? `<p class="stackline">${p.stack.split(",").slice(0, 3).map((t) => t.trim()).join(" · ")}</p>` : ""}
    ${links && size !== "s" ? `<div class="tile-links">${links}</div>` : ""}
    ${picture}
  </article>`;
}).join("");

$("#pyramid").innerHTML = PYRAMID.map((row, i) => `
  <div class="tier${i === 0 ? " tier--top" : ""}">
    <span class="tier-name">${row.tier}</span>
    <ul class="tier-row">${row.items.map(([name, icon]) => `
      <li class="tool"><span><img src="icons/${icon}.svg" alt="" width="30" height="30" loading="lazy"></span>${name}</li>`).join("")}
    </ul>
    <span class="tier-count">${row.items.length}</span>
  </div>`).join("");

$("#langs").innerHTML = LANGUAGES.map(([name, level]) => `<li>${name}<small>${level}</small></li>`).join("");

// ---------------------------------------------------------------- the night sea
// Tiny glowing dots drift and twinkle behind the hero, like plankton or a whale shark's spots.
// Still under reduced motion; paused when the hero is off screen.
(() => {
  const canvas = document.querySelector(".sea");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w, h, dots, running = true;
  function size() {
    const r = devicePixelRatio || 1;
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * r; canvas.height = h * r; ctx.setTransform(r, 0, 0, r, 0, 0);
    const n = Math.round(Math.min(120, (w * h) / 9000));
    dots = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 1.4 + .3, a: Math.random() * .6 + .15,
      vx: (Math.random() - .5) * .12, vy: -(Math.random() * .18 + .03),
      t: Math.random() * Math.PI * 2,
    }));
  }
  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const d of dots) {
      if (!still) { d.x += d.vx; d.y += d.vy; d.t += .02; if (d.y < -4) { d.y = h + 4; d.x = Math.random() * w; } }
      const a = d.a * (.6 + .4 * Math.sin(d.t));
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(190, 215, 255, ${a})`; ctx.shadowColor = "rgba(168, 204, 255, .9)"; ctx.shadowBlur = 8;
      ctx.fill();
    }
    if (!still && running) requestAnimationFrame(draw);
  }
  size(); draw();
  addEventListener("resize", () => { size(); if (still) draw(); });
  new IntersectionObserver(([e]) => { const was = running; running = e.isIntersecting; if (running && !was && !still) draw(); }).observe(canvas);
})();

// ---------------------------------------------------------------- the cat watches the butterfly
(() => {
  const fly = document.querySelector(".butterfly");
  const cat = document.querySelector(".cat");
  if (!fly || !cat || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const pupils = cat.querySelectorAll(".pupil");
  function look() {
    const f = fly.getBoundingClientRect(), c = cat.getBoundingClientRect();
    const dx = f.x + f.width / 2 - (c.x + c.width * .52), dy = f.y + f.height / 2 - (c.y + c.height * .35);
    const len = Math.hypot(dx, dy) || 1;
    pupils.forEach((p) => { p.style.transform = `translate(${(dx / len) * 1.6}px, ${(dy / len) * 1.1}px)`; });
    requestAnimationFrame(look);
  }
  look();
})();
