/* ============================================================
   ITS KENNY MOSS: site config
   Edit these lists to add new releases. Everything is pulled
   from Kenny's Spotify artist profile:
   https://open.spotify.com/artist/19pX79hvvGg3JTFmDEccfz
   ============================================================ */

// Booking requests are handled on the booking page: see book/book.js.

const SPOTIFY_ARTIST = "https://open.spotify.com/artist/19pX79hvvGg3JTFmDEccfz";
const cover = (hash) => `https://i.scdn.co/image/ab67616d0000b273${hash}`;

// Newest first. type: "Single" | "EP" | "Album"
const RELEASES = [
  { title: "EATAH", id: "2y06dtrwUxd6G9PGmNswZj", type: "Single", year: 2026, img: cover("75d8bdf548b91e92bbd27136"), latest: true },
  { title: "Mi amour", id: "1Agy12O8A5NWHb1aukYTzO", type: "Single", year: 2026, img: cover("a48e4066a53b75eaa0e7c632") },
  { title: "2:22 A.M", id: "6RZbnat6juf5fuHXOUKXUI", type: "EP", year: 2026, img: cover("2131136e123e23d707da6f53") },
  { title: "HURL", id: "0t1QcZE8s1hxCMlqGto8Q0", type: "Single", year: 2026, img: cover("e20005e76672b714a49eb9ee") },
  { title: "MEET ME IN DA CLUB", id: "2L46O7tJsLEtMtTA4dsmDV", type: "EP", year: 2025, img: cover("5967acc524a0e2916a1f9e01") },
];

const TRACKS = [
  { title: "will u be?", id: "0kS2nZtfCtQ0NLiZzR6ZSn", from: "Mi amour", len: "2:38" },
  { title: "EATAH", id: "6bxffmU78tBufHqYpRSQtm", from: "EATAH", len: "2:56" },
  { title: "I choose you (with GVN)", id: "1bfQHqYJVKk9oGDmVtNUTT", from: "Mi amour", len: "3:04" },
  { title: "Stay awhile", id: "6nzFaDooCuDRD8TmP3LuJp", from: "2:22 A.M", len: "2:58" },
  { title: "Coulda been", id: "1PW43L1dM3CBzPyrQ5pL1S", from: "2:22 A.M", len: "3:40", explicit: true },
  { title: "HURL", id: "0JCQ42WgE0L6kvz1BZo2JB", from: "HURL", len: "1:37", explicit: true },
];

/* ---------------- helpers ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const icon = (name) => `<svg><use href="#i-${name}"/></svg>`;

/* ---------------- Spotify player ---------------- */
const player = $("#spotify-player");
function play(kind, id, title, meta, img) {
  player.src = `https://open.spotify.com/embed/${kind}/${id}?utm_source=generator&theme=0`;
  player.title = `Spotify player: ${title} by Kenny Moss`;
  $("#now-title").textContent = title;
  $("#now-meta").textContent = meta;
  if (img) { $("#now-cover").src = img; $("#now-cover").alt = `${title} cover art`; }
  document.querySelectorAll("[data-playing]").forEach((el) => el.removeAttribute("data-playing"));
  const card = document.querySelector(`[data-id="${id}"]`);
  if (card) card.setAttribute("data-playing", "");
  $(".music__player").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

$("#disco").innerHTML = RELEASES.map((r, i) => `
  <article class="rel" data-id="${r.id}" style="--tilt:${[-3, 2, -1.5, 3, -2][i % 5]}deg" ${r.latest ? "data-playing" : ""}>
    <button class="rel__art" type="button" aria-label="Play ${esc(r.title)}">
      <img src="${r.img}" alt="${esc(r.title)} cover art" loading="lazy">
      <span class="rel__play" aria-hidden="true">▶</span>
      ${r.latest ? '<span class="rel__new">NEW</span>' : ""}
    </button>
    <div class="rel__info">
      <h4>${esc(r.title)}</h4>
      <p>${r.type} · ${r.year}</p>
      <a href="https://open.spotify.com/album/${r.id}" target="_blank" rel="noopener">Stream ${icon("arrow")}</a>
    </div>
  </article>`).join("");

$("#disco").addEventListener("click", (e) => {
  const btn = e.target.closest(".rel__art");
  if (!btn) return;
  const r = RELEASES.find((x) => x.id === btn.closest(".rel").dataset.id);
  play("album", r.id, r.title, `${r.type} · ${r.year}`, r.img);
});

$("#tracks").innerHTML = TRACKS.map((t, i) => `
  <li class="trk" data-id="${t.id}">
    <span class="trk__n">${String(i + 1).padStart(2, "0")}</span>
    <button class="trk__play" type="button" aria-label="Play ${esc(t.title)}">▶</button>
    <span class="trk__t">${esc(t.title)}${t.explicit ? ' <b class="e" title="Explicit">E</b>' : ""}<small>${esc(t.from)}</small></span>
    <span class="trk__len">${t.len}</span>
    <a class="trk__link" href="https://open.spotify.com/track/${t.id}" target="_blank" rel="noopener" aria-label="Open ${esc(t.title)} on Spotify">${icon("spotify")}</a>
  </li>`).join("");

$("#tracks").addEventListener("click", (e) => {
  const btn = e.target.closest(".trk__play");
  if (!btn) return;
  const t = TRACKS.find((x) => x.id === btn.closest(".trk").dataset.id);
  const rel = RELEASES.find((r) => r.title === t.from);
  play("track", t.id, t.title, `from ${t.from}`, rel && rel.img);
});

/* ---------------- Instagram live feed (load on open) ---------------- */
const igDetails = $(".ig-live");
igDetails.addEventListener("toggle", () => {
  const f = igDetails.querySelector("iframe");
  if (igDetails.open && !f.src) f.src = f.dataset.src;
});

/* ---------------- mobile menu ---------------- */
const burger = $(".nav__burger");
const menu = $("#mobile-menu");
function setMenu(open) {
  burger.setAttribute("aria-expanded", String(open));
  menu.hidden = !open;
  document.body.classList.toggle("menu-open", open);
}
burger.addEventListener("click", () => setMenu(menu.hidden));
menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });

/* ================================================================
   VIRAL REACH: real public numbers, copied from TikTok on STATS_AS_OF.
   Update these by hand. Don't estimate: only use numbers shown on the platform.
   ================================================================ */
const STATS_AS_OF = "December 17, 2026";

// Profile-level numbers (followers are people, likes/views are interactions)
const PROFILE_STATS = [
  { n: 5.7, suffix: "M", label: "TikTok likes", note: "all-time, whole profile" },
  { n: 18.9, suffix: "K", label: "TikTok followers" },
  { n: 11.2, suffix: "K", label: "Instagram followers" },
];

// Top TikToks. views/likes/comments/saves/shares exactly as TikTok displays them.
// Leave shares as null when it isn't shown publicly.
// Each video's still lives at assets/img/tt-<id>.jpg (a frame grabbed from the public video).
const TT_HITS = [
  { id: "7143041625780997419", views: 3.9, vs: "M", likes: "940.3K", comments: "5,034", saves: "44.4K", shares: null, caption: "#fyp", type: "Viral clip", date: "Sep 2022" },
  { id: "7249503579554303275", views: 2.8, vs: "M", likes: "692.3K", comments: "4,549", saves: "58.7K", shares: null, caption: "Mans on the drums not playin wit yall #radioheadcreep", type: "Music moment", date: "Jun 2023" },
  { id: "7354414764136631594", views: 2.3, vs: "M", likes: "510.3K", comments: "1,222", saves: "34.2K", shares: null, caption: "Like damn yall was cool ash this whole time? Sick bout it", type: "Relatable skit", date: "Apr 2024" },
  { id: "7332912440952311086", views: 920.9, vs: "K", likes: "227.2K", comments: "1,628", saves: "23.3K", shares: null, caption: "Thats why its live, love, skilla baby! 🌟", type: "Lip-sync / dance", date: "Feb 2024" },
  { id: "7547076344090316046", views: 314.3, vs: "K", likes: "58.7K", comments: "376", saves: "3,962", shares: "2,471", caption: "Burn so bad 😭😭😭 #locs", type: "Loc content", date: "Sep 2025" },
];

// Top Instagram Reels. Add entries like:
// { url: "https://www.instagram.com/reel/XXXX/", views: 1.2, vs: "M", likes: "50K", comments: "300", shares: null, caption: "...", type: "..." }
const IG_HITS = [];

// Music promotion packages. price: number, or null to show "Request a quote".
const PACKAGES = [
  { key: "feature", name: "Song Feature", price: 100, items: ["A musical feature on your song", "Creative collaboration", "Feature delivered as agreed"] },
  { key: "feature-social", name: "Song Feature + Social Promotion", price: 250, hot: true, items: ["A musical feature on your song", "A promo video or content featuring your song", "Promotion through my social media", "Exposure to my audience"] },
  { key: "placement", name: "Viral Music Placement", price: null, items: ["TikTok content featuring your song", "Instagram Reel featuring your song", "Creative video concepts built around your music", "Music content or a mashup using your track", "Cross-platform campaigns"], note: "You choose the platforms and deliverables." },
];

// package key -> service key on the booking page (book/)
const BOOK_KEY = { feature: "song-feature", "feature-social": "feature-social", placement: "promote-song" };

const CONTENT_TYPES = ["Soundtrack to a TikTok", "Comedy / skit", "Concept built around the song", "Mashup", "Instagram Reel", "Dance / lip-sync", "Something custom"];

// "Imagine your song here": real organic videos and how a song could fit.
const IMAGINE = [
  { id: "7249503579554303275", how: "Music-first moments like this one are made for a new track. Your song could be the groove the whole video rides on." },
  { id: "7354414764136631594", how: "Short relatable skits live on their audio. Your hook could be the punchline sound people remember and reuse." },
  { id: "7332912440952311086", how: "Lip-sync and dance clips put the song front and center. Your chorus could be the part everyone mouths along to." },
  { id: "7547076344090316046", how: "Lifestyle and loc content pairs with a vibe track. Your song could set the mood in the background of a day-in-the-life." },
];

/* ---------------- render: reach ---------------- */
const fmtCount = (n, s) => n + s;
$("#stats-asof").textContent = `Numbers are public counts shown on TikTok and Instagram as of ${STATS_AS_OF}. Views count plays, not unique people.`;
$("#reach-stats").innerHTML = PROFILE_STATS.map((s) => `
  <li><span class="count" data-to="${s.n}" data-suffix="${s.suffix}">${s.n}${s.suffix}</span><b>${esc(s.label)}</b>${s.note ? `<small>${esc(s.note)}</small>` : ""}</li>`).join("");

const ttUrl = (id) => `https://www.tiktok.com/@itskennymoss/video/${id}`;
const ttThumb = (id) => `<img class="thumb" src="assets/img/tt-${id}.jpg" alt="" loading="lazy" decoding="async" onerror="this.remove()">`;
const tilt = (i) => [-2.5, 1.8, -1.2, 2.4, -1.8, 1.2][i % 6];
const num = (v) => v.views * (v.vs === "M" ? 1e6 : v.vs === "K" ? 1e3 : 1);
const short = (n) => (n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : `${Math.round(n / 1e3)}K`);
const rank = (i) => `<span class="poster__rank">#${i + 1}</span>`;

// Each platform is ranked on its own numbers. TikTok and Instagram metrics are never mixed.
const ttTop = [...TT_HITS].sort((a, b) => num(b) - num(a));
$("#tt-sum").innerHTML = `<b>${short(ttTop.reduce((t, v) => t + num(v), 0))}</b> views across my top ${ttTop.length} TikToks`;
$("#tt-hits").innerHTML = ttTop.map((v, i) => `
  <article class="poster${i === 0 ? " poster--top" : ""}" style="--tilt:${tilt(i)}deg">
    ${rank(i)}
    <button class="poster__play" type="button" data-video="${v.id}" aria-label="Watch: ${esc(v.caption)}">
      ${ttThumb(v.id)}
      <span class="poster__views"><span class="count" data-to="${v.views}" data-suffix="${v.vs}">${fmtCount(v.views, v.vs)}</span><em>views</em></span>
      <span class="poster__btn" aria-hidden="true">▶</span>
      <span class="poster__type">${esc(v.type)}</span>
    </button>
    <p class="poster__cap">“${esc(v.caption)}”</p>
    <ul class="poster__meta">
      <li><b>${v.likes}</b> likes</li><li><b>${v.comments}</b> comments</li>
      <li><b>${v.saves}</b> saves</li>${v.shares ? `<li><b>${v.shares}</b> shares</li>` : ""}
    </ul>
    <a class="poster__link" href="${ttUrl(v.id)}" target="_blank" rel="noopener">Original on TikTok · ${esc(v.date)} ${icon("arrow")}</a>
  </article>`).join("");

const igTop = [...IG_HITS].sort((a, b) => num(b) - num(a));
if (igTop.length) {
  $("#ig-sum").innerHTML = `<b>${short(igTop.reduce((t, v) => t + num(v), 0))}</b> plays across my top ${igTop.length} Reels`;
  $("#ig-hits").innerHTML = igTop.map((v, i) => `
    <article class="poster poster--ig${i === 0 ? " poster--top" : ""}" style="--tilt:${tilt(i + 1)}deg">
      ${rank(i)}
      <a class="poster__play" href="${v.url}" target="_blank" rel="noopener" aria-label="Watch on Instagram: ${esc(v.caption)}">
        ${v.thumb ? `<img class="thumb" src="${v.thumb}" alt="" loading="lazy" decoding="async" onerror="this.remove()">` : ""}
        <span class="poster__views"><span class="count" data-to="${v.views}" data-suffix="${v.vs}">${fmtCount(v.views, v.vs)}</span><em>plays</em></span>
        <span class="poster__btn" aria-hidden="true">▶</span>
        <span class="poster__type">${esc(v.type || "Reel")}</span>
      </a>
      <p class="poster__cap">“${esc(v.caption)}”</p>
      <ul class="poster__meta"><li><b>${v.likes}</b> likes</li><li><b>${v.comments}</b> comments</li>${v.shares ? `<li><b>${v.shares}</b> shares</li>` : ""}</ul>
      <a class="poster__link" href="${v.url}" target="_blank" rel="noopener">Original Reel on Instagram ${icon("arrow")}</a>
    </article>`).join("");
} else {
  // No Reel numbers yet: show the real follower count only, never placeholder stats.
  const ig = PROFILE_STATS.find((s) => s.label === "Instagram followers");
  $("#ig-sum").textContent = "Reels, fits and behind-the-scenes.";
  $("#ig-hits").innerHTML = `
    <a class="poster poster--ig poster--wide" href="https://www.instagram.com/itskennymoss/reels/" target="_blank" rel="noopener">
      <span class="poster__views"><span class="count" data-to="${ig.n}" data-suffix="${ig.suffix}">${ig.n}${ig.suffix}</span><em>followers</em></span>
      <span class="poster__cap">Follow along for the latest Reels. Tap to watch them on Instagram.</span>
      <span class="btn btn--black">Watch Reels ${icon("arrow")}</span>
    </a>`;
}

/* count-up animation */
function countUp(el) {
  const to = parseFloat(el.dataset.to), suf = el.dataset.suffix || "";
  const dec = to % 1 ? 1 : 0;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const t0 = performance.now(), dur = 1400;
  const tick = (t) => {
    const p = Math.min(1, Math.max(0, (t - t0) / dur)), e = 1 - Math.pow(1 - p, 3);
    el.textContent = (to * e).toFixed(dec) + suf;
    if (p < 1) requestAnimationFrame(tick); else el.textContent = (dec ? to.toFixed(1) : Math.round(to)) + suf;
  };
  requestAnimationFrame(tick);
}
const countIO = "IntersectionObserver" in window && new IntersectionObserver((ents) => {
  ents.forEach((en) => { if (en.isIntersecting) { countUp(en.target); countIO.unobserve(en.target); } });
}, { threshold: 0.6 });
if (countIO) document.querySelectorAll(".count").forEach((el) => countIO.observe(el));

/* video modal */
const vm = $("#vm");
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-video]");
  if (!b) return;
  const id = b.dataset.video;
  $("#vm-frame").src = `https://www.tiktok.com/player/v1/${id}?autoplay=1&description=1&music_info=1&rel=0`;
  $("#vm-link").href = ttUrl(id);
  vm.showModal ? vm.showModal() : vm.setAttribute("open", "");
});
vm.addEventListener("close", () => { $("#vm-frame").src = "about:blank"; });

/* ---------------- render: promo ---------------- */
$(".wave").innerHTML = Array.from({ length: 64 }, (_, i) => `<i style="--d:${(i * 0.07) % 1.3}s;--h:${30 + ((i * 37) % 70)}%"></i>`).join("");

const priceLabel = (p) => (p == null ? "Request a quote" : `$${p}`);
$("#packages").innerHTML = PACKAGES.map((p, i) => `
  <article class="pk ${p.hot ? "pk--hot" : ""}">
    ${p.hot ? '<span class="pk__flag">feature + promo</span>' : ""}
    <span class="pk__num">Package 0${i + 1}</span>
    <h4>${esc(p.name)}</h4>
    <p class="pk__price">${priceLabel(p.price)}</p>
    <ul>${p.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
    ${p.note ? `<p class="pk__note">${esc(p.note)}</p>` : ""}
    <a class="btn ${p.hot ? "btn--on-dark" : "btn--pink"} btn--block" href="book/?service=${BOOK_KEY[p.key]}" data-service="${BOOK_KEY[p.key]}" aria-haspopup="dialog">${p.price == null ? "Request a quote" : "Book this package"} ${icon("arrow")}</a>
  </article>`).join("");

const byId = Object.fromEntries(TT_HITS.map((v) => [v.id, v]));
$("#imagine").innerHTML = IMAGINE.map((x, i) => {
  const v = byId[x.id];
  return `
  <article class="im" style="--tilt:${tilt(i + 2)}deg">
    <button class="im__vid" type="button" data-video="${v.id}" aria-label="Watch: ${esc(v.caption)}">
      ${ttThumb(v.id)}
      <span class="im__slot">YOUR SONG HERE</span>
      <span class="poster__btn" aria-hidden="true">▶</span>
    </button>
    <div class="im__body">
      <p class="im__tags"><span>TikTok</span><span>${esc(v.type)}</span><span class="org">Organic, not sponsored</span></p>
      <p class="im__views"><span class="count" data-to="${v.views}" data-suffix="${v.vs}">${fmtCount(v.views, v.vs)}</span> views</p>
      <p>${esc(x.how)}</p>
    </div>
  </article>`;
}).join("");
if (countIO) document.querySelectorAll("#imagine .count").forEach((el) => countIO.observe(el));

/* ---------------- dialogs ---------------- */
document.addEventListener("click", (e) => {
  const c = e.target.closest("[data-close]");
  if (c) c.closest("dialog").close();
});
vm.addEventListener("click", (e) => { if (e.target === vm) vm.close(); });
// old deep link to the promo questionnaire now lives on the booking page
if (location.hash === "#promote-my-music") history.replaceState(null, "", "?service=promote-song#promote");

/* ---------------- mobile "Book me" bar ---------------- */
const mbar = $("#mbar");
if ("IntersectionObserver" in window) {
  const seen = new Set();
  const barIO = new IntersectionObserver((ents) => {
    ents.forEach((en) => (en.isIntersecting ? seen.add(en.target) : seen.delete(en.target)));
    mbar.classList.toggle("show", seen.size === 0);
  });
  [$(".flyer__ctas"), $(".poster-cta"), $(".footer")].forEach((el) => barIO.observe(el));
}

/* ---------------- intro: torn-tile name + drifting photo band ---------------- */
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll(".flyer .tiles[data-tiles]").forEach((t, w) => {
  t.innerHTML = [...t.dataset.tiles].map((c, i) => {
    const r = (((c.charCodeAt(0) * 13 + i * 29 + w * 7) % 13) - 6) * 0.7;
    return `<span class="tile${(i + w) % 4 === 2 ? " tile--pink" : ""}" style="--r:${r}deg;--i:${i + w * 5}">${esc(c)}</span>`;
  }).join("");
});
const flyer = $("#flyer");
requestAnimationFrame(() => flyer.classList.add("is-in"));
// pause the drifting band while it's off screen
if (!reduceMotion && "IntersectionObserver" in window) {
  new IntersectionObserver(([en]) => flyer.classList.toggle("is-paused", !en.isIntersecting)).observe(flyer);
}

/* ---------------- ransom-note headlines ---------------- */
document.querySelectorAll(".ransom[data-ransom]").forEach((h) => {
  const words = h.dataset.ransom.split(" ");
  h.setAttribute("aria-label", h.dataset.ransom);
  h.innerHTML = words.map((w) => `<span class="rw" aria-hidden="true">${[...w].map((c, i) => `<span class="rl" style="--r:${((c.charCodeAt(0) * 7 + i * 13) % 11) - 5}deg">${esc(c)}</span>`).join("")}</span>`).join(" ");
});

/* ---------------- reveal on scroll ---------------- */
const io = "IntersectionObserver" in window && new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".section__head, .card, .rel, .tt, .ig, .trk, .fs, .poster, .pk, .im, .formats li").forEach((el) => {
  el.classList.add("reveal");
  io ? io.observe(el) : el.classList.add("in");
});

$("#year").textContent = new Date().getFullYear();
