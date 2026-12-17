/* ITS KENNY MOSS: small helpers for phones and tablets (shared by / and /book) */
(() => {
  const nav = document.querySelector(".nav");
  const burger = document.querySelector(".nav__burger");
  const menu = document.getElementById("mobile-menu");
  const root = document.documentElement;

  // keep the open menu flush under the nav, whatever its real height
  const syncNav = () => nav && root.style.setProperty("--nav-h", Math.round(nav.getBoundingClientRect().height) + "px");
  syncNav();
  addEventListener("resize", syncNav, { passive: true });
  document.fonts && document.fonts.ready.then(syncNav);

  if (!burger || !menu) return;
  // zine-style numbering on the menu links
  menu.querySelectorAll(":scope > a:not(.mobile-menu__book)").forEach((a, i) => a.setAttribute("data-n", String(i + 1).padStart(2, "0")));

  const close = () => { if (!menu.hidden) burger.click(); };
  // Esc closes the menu and returns focus to the burger
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) { close(); burger.focus(); } });
  // rotating an iPad to landscape (desktop nav) closes the menu
  matchMedia("(min-width: 1100px)").addEventListener("change", (m) => m.matches && close());
})();
