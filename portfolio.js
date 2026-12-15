"use strict";

document.getElementById("year").textContent = new Date().getFullYear();

const header = document.querySelector(".site-header");
const menu = header.querySelector(".menu-button");
const nav = header.querySelector(".nav-links");
const links = [...nav.querySelectorAll("a")];

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
}

menu.hidden = false;
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) setMenu(false);
});
header.addEventListener("focusout", (event) => {
  if (!header.contains(event.relatedTarget)) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});
matchMedia("(max-width: 760px)").addEventListener("change", () => setMenu(false));

// Track section boundaries without running a scroll handler or animating on load.
function watchSections() {
  const sections = links.map(link => document.querySelector(link.hash));
  const contact = header.querySelector(".talk");
  const active = new Set();
  let atEnd = false;
  let observer;
  function update(entries) {
    for (const entry of entries) {
      if (entry.isIntersecting) active.add(entry.target);
      else active.delete(entry.target);
    }
    const current = sections.findLastIndex(section => active.has(section));
    if (!atEnd && current < 0) return;
    links.forEach((link, i) => {
      if (!atEnd && i === current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    if (atEnd) contact.setAttribute("aria-current", "location");
    else contact.removeAttribute("aria-current");
  }
  function observeTopOfPage(height) {
    observer?.disconnect();
    active.clear();
    const bottom = Math.max(0, height - Math.max(145, Math.round(height * .32)));
    observer = new IntersectionObserver(update, {rootMargin: "-72px 0px -" + bottom + "px 0px"});
    sections.forEach(section => observer.observe(section));
  }
  window.addEventListener("resize", () => observeTopOfPage(window.innerHeight));
  const footerObserver = new IntersectionObserver(([entry]) => {
    // Reuse the browser's viewport measurement to avoid a synchronous layout.
    if (!observer) observeTopOfPage(entry.rootBounds?.height ?? window.innerHeight);
    atEnd = entry.isIntersecting;
    update([]);
  });
  footerObserver.observe(document.querySelector(".contact-bottom"));
}

// The full write-ups are plain HTML. Enhance them with a native modal when available.
const dialog = document.querySelector("#project-dialog");
if (typeof dialog.showModal === "function") {
  const content = dialog.querySelector(".dialog-body");
  const name = document.getElementById("project-title");
  document.querySelectorAll(".project").forEach(project => {
    const heading = project.querySelector("h3");
    const title = heading.textContent;
    const details = project.querySelector(".details");
    details.remove();
    const open = document.createElement("button");
    open.type = "button";
    open.className = "open-project";
    open.setAttribute("aria-haspopup", "dialog");
    open.innerHTML = '<svg aria-hidden="true"><use href="#arrow"></use></svg>';
    open.prepend(title);
    heading.replaceChildren(open);

    open.addEventListener("click", () => {
      name.textContent = title;
      const subheading = details.querySelector("h4");
      if (subheading) {
        const headline = document.createElement("h3");
        headline.textContent = subheading.textContent;
        subheading.replaceWith(headline);
      }
      content.replaceChildren(project.querySelector("p").cloneNode(true),
        project.querySelector(".tags").cloneNode(true), details);
      dialog.showModal();
      dialog.scrollTop = 0;
    });
  });
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const {left, right, top, bottom} = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
  });
}

// Keep links to the original site's individual sections working.
function showBackgroundItem() {
  const item = document.getElementById(location.hash.slice(1));
  if (item instanceof HTMLDetailsElement) item.open = true;
}
showBackgroundItem();
window.addEventListener("hashchange", showBackgroundItem);

const copy = document.querySelector(".copy-email");
if (navigator.clipboard?.writeText) {
  const status = document.querySelector(".copy-status");
  const email = document.querySelector(".email");
  let reset;
  copy.hidden = false;
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email.textContent);
      status.textContent = "Email copied";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(email);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = "Email selected. Use Copy to save it.";
    }
    clearTimeout(reset);
    reset = setTimeout(() => { status.textContent = ""; }, 3000);
  });
}

if ("IntersectionObserver" in window) watchSections();
