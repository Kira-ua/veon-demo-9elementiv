// Small progressive enhancements. Everything on the page works and is visible without this script.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasIO = "IntersectionObserver" in window;

// Header: hairline under the bar once the page is scrolled.
const header = document.querySelector<HTMLElement>("[data-header]");
if (header) {
  const onScroll = (): void => { header.classList.toggle("is-scrolled", window.scrollY > 8); };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

// Menu popover: close after an anchor is chosen.
const menu = document.getElementById("menu");
if (menu && "hidePopover" in menu) {
  menu.querySelectorAll<HTMLAnchorElement>("[data-menu-link]").forEach((a) => {
    a.addEventListener("click", () => { (menu as HTMLElement & { hidePopover: () => void }).hidePopover(); });
  });
}

// Bottom call bar (under 768 px): appears once the first screen is scrolled past.
const bar = document.querySelector<HTMLElement>("[data-mbar]");
const hero = document.getElementById("hero");
if (bar) {
  if (hero && hasIO) {
    new IntersectionObserver(([e]) => { bar.classList.toggle("is-shown", !e.isIntersecting); header?.classList.toggle("is-past-hero", !e.isIntersecting); }, { threshold: 0, rootMargin: "-96px 0px 0px 0px" }).observe(hero);
  } else {
    bar.classList.add("is-shown");
    header?.classList.add("is-past-hero");
  }
}

// Area scale: lines grow to their length once, when the scale enters the screen.
const scale = document.querySelector<HTMLElement>("[data-scale]");
if (scale) {
  if (reduce || !hasIO) {
    scale.classList.add("is-in");
  } else {
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { scale.classList.add("is-in"); io.disconnect(); }
    }, { threshold: 0.2 });
    io.observe(scale);
  }
}

// Tabs «Моделі / Готові котеджі»: roving tabindex, arrows, Home/End.
document.querySelectorAll<HTMLElement>("[data-tabs]").forEach((root) => {
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>("[role='tab']"));
  const panels = tabs.map((t) => document.getElementById(t.getAttribute("aria-controls") || ""));
  const select = (i: number, focus: boolean): void => {
    tabs.forEach((t, j) => {
      const on = i === j;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      const p = panels[j];
      if (!p) return;
      p.hidden = !on;
      if (on && !reduce) { p.classList.remove("is-entering"); void p.offsetWidth; p.classList.add("is-entering"); }
    });
    if (focus) tabs[i].focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(i, false));
    t.addEventListener("keydown", (e: KeyboardEvent) => {
      const last = tabs.length - 1;
      const next = e.key === "ArrowRight" ? (i === last ? 0 : i + 1)
        : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1)
        : e.key === "Home" ? 0 : e.key === "End" ? last : -1;
      if (next < 0) return;
      e.preventDefault();
      select(next, true);
    });
  });
  // initial state: first tab; the ready panel is hidden only once scripting runs
  tabs.forEach((t, j) => { const p = panels[j]; if (p) p.hidden = t.getAttribute("aria-selected") !== "true"; });
});
