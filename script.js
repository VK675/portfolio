// Edit your data here. The projects themselves live in projects.js.
const CONFIG = {
  github: "https://github.com/VK675",
  linkedin: "https://www.linkedin.com/in/valerii-kravcenko-402240407/",
  email: "valeriikravchenko6@gmail.com",
};

// "The work": the order of the tiles and their size (xl, l, m or s).
// xl + l share the first row, three m the second, four s the third.
const WORK = [
  { id: "eu-explorer", size: "xl" },
  { id: "sunny", size: "l" },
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

