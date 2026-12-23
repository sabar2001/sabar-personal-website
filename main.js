function setOpen(button, open) {
  button.setAttribute("aria-expanded", String(open));
  const chev = button.querySelector(".chev");
  if (chev) chev.textContent = open ? "–" : "+";
}

function toggleFromButton(button) {
  const open = button.getAttribute("aria-expanded") === "true";
  setOpen(button, !open);
  const controls = button.getAttribute("aria-controls");
  if (controls) {
    document.getElementById(controls).hidden = open;
    return;
  }
  const detail = button.parentElement.querySelector(".detail");
  if (detail) detail.hidden = open;
}

document.querySelectorAll(".section-btn, .nest-btn, .item-btn, .build-btn, .skills-btn").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleFromButton(button);
  });
});

function openSection(id) {
  const section = document.getElementById(id);
  if (!section) return;
  const button = section.querySelector(".section-btn");
  if (button && button.getAttribute("aria-expanded") !== "true") {
    toggleFromButton(button);
  }
  section.scrollIntoView({ block: "start" });
}

document.querySelectorAll('header nav a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const id = link.getAttribute("href").slice(1);
    if (!document.getElementById(id)) return;
    event.preventDefault();
    openSection(id);
    history.replaceState(null, "", `#${id}`);
  });
});

if (location.hash) {
  openSection(location.hash.slice(1));
}
