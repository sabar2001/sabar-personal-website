function setOpen(button, open) {
  button.setAttribute("aria-expanded", String(open));
}

function setExpanded(button, open) {
  setOpen(button, open);
  const controls = button.getAttribute("aria-controls");
  if (controls) {
    const panel = document.getElementById(controls);
    if (panel) panel.hidden = !open;
    return;
  }
  const detail = button.parentElement.querySelector(".detail");
  if (detail) detail.hidden = !open;
}

function toggleFromButton(button) {
  const open = button.getAttribute("aria-expanded") === "true";
  setExpanded(button, !open);
}

function applySectionDefaults(section) {
  if (!section) return;

  if (section.id === "experience") {
    section.querySelectorAll(".item-btn").forEach((button, index) => {
      setExpanded(button, index === 0);
    });
  }

  if (section.id === "builds") {
    section.querySelectorAll(".build-btn").forEach((button) => {
      setExpanded(button, true);
    });
  }

  if (section.id === "creatives") {
    section.querySelectorAll(".nest-btn").forEach((button) => {
      setExpanded(button, true);
    });
  }
}

document.querySelectorAll(".section-btn, .nest-btn, .item-btn, .build-btn").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    const isSection = button.classList.contains("section-btn");
    const willOpen = isSection && button.getAttribute("aria-expanded") !== "true";
    toggleFromButton(button);
    if (willOpen) applySectionDefaults(button.closest(".section"));
  });
});

function openSection(id) {
  const section = document.getElementById(id);
  if (!section) return;
  const button = section.querySelector(".section-btn");
  if (button && button.getAttribute("aria-expanded") !== "true") {
    toggleFromButton(button);
    applySectionDefaults(section);
  }
  section.scrollIntoView({ block: "start" });
}

if (location.hash) {
  openSection(location.hash.slice(1));
}
