// Keep sections on one page. Paper links are shareable URL fragments.
const panels = [...document.querySelectorAll("dialog")];
const sectionLinks = [...document.querySelectorAll("nav a:not(.cv)")];
const sections = sectionLinks.map(link => document.querySelector(link.hash));
const navHeight = document.querySelector("header");
let lastTrigger;
let localPanel;
function updateSection() {
  const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const cutoff = navHeight.offsetHeight + 48;
  const current = bottom ? sections.at(-1) : sections.filter(s => s.getBoundingClientRect().top <= cutoff).pop();
  sectionLinks.forEach((a, i) => {
    if (sections[i] === current) a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
  });
}
function syncPanel() {
  const selected = localPanel || panels.find(p => "#" + p.id === location.hash);
  for (const panel of panels) {
    if (panel.open && panel !== selected) panel.close();
  }
  if (selected && !selected.open) {
    selected.showModal();
    selected.scrollTop = 0;
  } else if (!selected && lastTrigger) {
    lastTrigger.focus({preventScroll: true});
    lastTrigger = null;
  }
  updateSection();
}
function dismissPanel() {
  if (localPanel) {
    localPanel = null;
    syncPanel();
  } else if (history.state?.openedHere) history.back();
  else {
    const target = "#research";
    try {
      history.replaceState(null, "", target);
    } catch {
      location.hash = target;
    }
    syncPanel();
    document.getElementById(location.hash.substring(1))?.scrollIntoView();
  }
}
for (const trigger of document.querySelectorAll('a[aria-haspopup="dialog"]')) {
  trigger.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    lastTrigger = trigger;
    try {
      history.pushState({openedHere:true}, "", trigger.hash);
    } catch {
      // A sandboxed file preview may restrict session history.
      localPanel = document.getElementById(trigger.hash.slice(1));
    }
    syncPanel();
  });
}
for (const panel of panels) {
  panel.querySelector(".close").addEventListener("click", dismissPanel);
  panel.addEventListener("click", event => { if (event.target === panel) dismissPanel(); });
  panel.addEventListener("cancel", event => {event.preventDefault(); dismissPanel();});
}
document.querySelector(".courses").addEventListener("toggle", updateSection);
window.addEventListener("scroll", updateSection, {passive:true});
window.addEventListener("resize", updateSection);
window.addEventListener("hashchange", syncPanel);
window.addEventListener("popstate", syncPanel);
window.addEventListener("pageshow", syncPanel);
syncPanel();
