/* ============================================================
   ITS KENNY MOSS: booking page (/book)
   Lists the services. Services, prices, questionnaires and the
   pop-up form live in booking.js (shared with the homepage).
   ============================================================ */
const { SERVICES, priceLabel, icon, esc } = window.KMBooking;
const $ = (s, r = document) => r.querySelector(s);

/* ---------------- tile headline ---------------- */
document.querySelectorAll("[data-tiles]").forEach((line, w) => {
  line.innerHTML = line.dataset.tiles.split(" ").map((word, wi) => `<span class="tw">${[...word].map((c, i) => {
    const r = (((c.charCodeAt(0) * 13 + i * 29 + w * 7) % 11) - 5) * 0.9;
    return `<span class="tile${(i + w + wi) % 5 === 3 ? " tile--pink" : ""}" style="--r:${r}deg;--i:${w * 4 + i}">${esc(c)}</span>`;
  }).join("")}</span>`).join(" ");
});

/* ---------------- service cards (each opens its own pop-up form) ---------------- */
document.querySelectorAll(".svc-list").forEach((list) => {
  list.innerHTML = SERVICES.filter((s) => s.group === list.dataset.group).map((s, i) => `
    <button class="svc-btn" type="button" data-service="${s.key}" aria-haspopup="dialog" style="--tilt:${[-1.2, .8, -.6, 1.1, -.9, .6, -1][i % 7]}deg">
      <span class="svc-btn__icon" aria-hidden="true">${s.icon.length > 2 ? icon(s.icon) : s.icon}</span>
      <span class="svc-btn__text"><b>${esc(s.name)}</b><small>${esc(s.blurb)}</small></span>
      <span class="price-sticker${s.price == null ? " price-sticker--quote" : ""}">${priceLabel(s.price)}</span>
      <svg class="svc-btn__arrow" aria-hidden="true"><use href="#i-arrow"/></svg>
    </button>`).join("");
});
document.querySelectorAll(".perform-grid").forEach((grid) => {
  grid.innerHTML = SERVICES.filter((s) => s.group === "perform").map((s, i) => `
    <article class="pf" style="--tilt:${[-1, .8, -.6, 1][i % 4]}deg">
      <p class="pf__num">${s.num}</p>
      <h4 class="pf__title">${esc(s.name)}</h4>
      <p class="pf__blurb">${esc(s.blurb)}</p>
      <ul class="pf__list">${s.includes.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      <span class="price-sticker price-sticker--quote">${priceLabel(s.price)}</span>
      <button class="btn btn--pink btn--block pf__go" type="button" data-service="${s.key}" aria-haspopup="dialog">Book this ${icon("arrow")}</button>
    </article>`).join("");
});

/* ---------------- mobile menu ---------------- */
const burger = $(".nav__burger"), menu = $("#mobile-menu");
function setMenu(open) { burger.setAttribute("aria-expanded", String(open)); menu.hidden = !open; document.body.classList.toggle("menu-open", open); }
burger.addEventListener("click", () => setMenu(menu.hidden));
menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });

$("#year").textContent = new Date().getFullYear();
