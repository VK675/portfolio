// Project page: shows one project from PROJECTS (projects.js).
// Which one comes from the address, e.g. project.html?id=folio

// 1. Read the id from the address
const id = new URLSearchParams(location.search).get("id");

// 2. Find the project with that id (like list.Find(p => p.Id == id) in C#)
const project = PROJECTS.find((p) => p.id === id);

const main = document.querySelector("#project");

// 3. Show it, or a message if the id is missing or wrong
if (project) {
  document.title = `${project.title}: ${project.category}`;

  // Optional fields: add `description` (text) and `features` (list) to a project in projects.js
  const description = project.description ? `<p class="project-desc">${project.description}</p>` : "";
  const features = project.features
    ? `<h2 class="project-label">Features</h2><ul class="project-features">${project.features.map((f) => `<li>${f}</li>`).join("")}</ul>`
    : "";

  const tags = project.stack.split(",").map((t) => `<li>${t.trim()}</li>`).join("");

  // The first link is the white pill, the rest are text links
  const links = [
    project.demo ? { href: project.demo, label: "Visit the site", out: true } : null,
    project.download ? { href: project.download, label: "Download the APK", out: false } : null,
    project.github ? { href: project.github, label: "See the code", out: true } : null,
  ].filter(Boolean)
    .map((l, i) => `<a class="${i === 0 ? "pill" : "link"}" href="${l.href}"${l.out ? ' target="_blank" rel="noopener"' : ""}>${l.label}</a>`)
    .join("");

  // The picture: a screenshot in a window frame; Folio's app icon; EscoTech (no screenshot) shows its tools
  const icons = { Kotlin: "kotlin-original", Firebase: "firebase-original", Android: "android-original" };
  let picture;
  if (!project.image) {
    const list = project.stack.split(",").map((t) => icons[t.trim()]).filter(Boolean);
    picture = `<div class="icons">${list.map((i) => `<span><img src="icons/${i}.svg" alt=""></span>`).join("")}</div>`;
  } else {
    picture = `<img src="${project.image}" alt="${project.title}, screenshot">`;
  }
  const iconOnly = project.id === "folio";

  main.innerHTML = `
    <div class="wrap">
      <a class="project-back" href="index.html#work">‹ All projects</a>
      <div class="project-grid">
        <div class="project-text">
          <span class="status status--${project.status === "Private repo" ? "priv" : project.status ? "wip" : "live"}">${project.status || "Live"}</span>
          <h1>${project.title}</h1>
          <p class="project-category">${project.category}</p>
          ${description}
          <h2 class="project-label">Built with</h2>
          <ul class="project-tags">${tags}</ul>
          ${features}
          ${links ? `<div class="project-links">${links}</div>` : ""}
        </div>
        <figure class="project-shot${iconOnly ? " project-shot--icon" : ""}"><div class="chrome"><i></i><i></i><i></i></div>${picture}</figure>
      </div>
    </div>`;
} else {
  main.innerHTML = `
    <div class="wrap">
      <h1>Project not found</h1>
      <p class="project-category">This project does not exist or the link is wrong.</p>
      <div class="project-links"><a class="pill" href="index.html#work">See all projects</a></div>
    </div>`;
}
