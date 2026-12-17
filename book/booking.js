/* ============================================================
   ITS KENNY MOSS: booking pop-up (shared by the homepage and /book)
   Services, prices and each service's questionnaire live here.
   Any element with data-service="<key>" opens that service's form in a modal.
   ============================================================ */
(() => {
// Requests are posted to FormSubmit (formsubmit.co), which emails each one to
// BOOKING_EMAIL. The very first request triggers a one-time "Activate form" email
// from FormSubmit: click it once and every request after that arrives normally.
// After activating, FormSubmit gives you a random alias you can paste in place of
// the address below so it isn't in the page source.
const BOOKING_EMAIL = "campbellkennedy09@gmail.com";
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${BOOKING_EMAIL}`;

/* ---------------- answer options ---------------- */
const PLATFORM_PICK = ["TikTok", "Instagram", "TikTok + Instagram"];
const PLATFORMS = ["TikTok", "Instagram", "In person", "Other"];
const TT_FORMATS = ["Soundtrack to a skit", "Dance / lip-sync", "Mashup", "Concept built around the song", "Day-in-the-life / loc content", "Something custom"];
const IG_FORMATS = ["Reel built around the song", "Fit / lifestyle Reel", "Skit Reel", "Story feature", "Something custom"];
const MIX_FORMATS = ["Soundtrack to a skit", "Dance / lip-sync", "Mashup", "Concept built around the song", "Fit / lifestyle Reel", "Something custom"];
const BRAND_DELIVERABLES = ["TikTok video", "Instagram Reel", "Story or post", "A series of videos", "Product in a skit", "Something custom"];
const PROMO_DELIVERABLES = ["In-person appearance", "TikTok video", "Instagram Reel", "Story or post", "Live performance", "Something custom"];
const EVENT_TYPES = ["Concert or show", "Festival", "Private event", "Brand event", "Launch or pop-up", "Club or party", "Other"];
const APPEARANCE_TYPES = ["Guest appearance", "Event appearance", "Hosting", "Special appearance", "Meet and greet", "Something else"];

/* ---------------- reusable fields ---------------- */
const F = {
  artist: { n: "artist", l: "Artist name", req: true, ac: "name" },
  name: { n: "name", l: "Your name", req: true, ac: "name" },
  email: { n: "email", l: "Email", t: "email", req: true, ac: "email" },
  phone: { n: "phone", l: "Phone (optional)", t: "tel", ac: "tel" },
  song: { n: "song", l: "Song title", req: true },
  stream: { n: "link", l: "Streaming link", t: "url", req: true, ph: "https://open.spotify.com/...", full: true },
  streamOpt: { n: "link", l: "Streaming link (if it's out)", t: "url", ph: "https://open.spotify.com/...", full: true },
  release: { n: "release", l: "Release date", t: "date" },
  demo: { n: "demo", l: "Unreleased? Private demo link", t: "url", ph: "Google Drive, Dropbox, SoundCloud...", full: true },
  goals: { n: "goals", l: "Promotional goals", t: "textarea", req: true, full: true, ph: "New single push, grow monthly listeners, start a TikTok sound..." },
  timeline: { n: "timeline", l: "Campaign timeline", req: true, ph: "e.g. live the week of March 3" },
  budget: { n: "budget", l: "Budget", ph: "e.g. $300" },
  budgetReq: { n: "budget", l: "Budget", req: true, ph: "e.g. $500" },
  details: { n: "details", l: "Additional details", t: "textarea", full: true, ph: "Anything else I should know?" },
};
const step = (title, ...fields) => ({ title, fields });

// price: a number in dollars, or null for "Request a quote". Keep these accurate.
// group: where /book lists it. platform: pre-filled answer for promo forms.
const SERVICES = [
  // 01 Promote something
  { key: "promote-song", group: "promo", name: "Song promotion", blurb: "Your track built into original videos on my pages.", price: null, icon: "♫",
    steps: [
      step("You", F.artist, F.email),
      step("The song", F.song, F.release, F.stream, F.demo),
      step("The campaign",
        { n: "platform", l: "Preferred platforms", t: "radio", opts: PLATFORM_PICK, req: true, full: true },
        F.goals, F.timeline, F.budget, F.details),
    ] },
  { key: "tiktok", group: "promo", name: "TikTok promotion", blurb: "Your song in content made for my TikTok.", price: null, icon: "tiktok",
    steps: [
      step("You", F.artist, F.email, { n: "handle", l: "Your TikTok (optional)", ph: "@yourname" }),
      step("The song", F.song, F.release, F.stream, F.demo),
      step("The TikTok",
        { n: "format", l: "What kind of TikTok? (pick any)", t: "checks", opts: TT_FORMATS, full: true },
        { n: "snippet", l: "Which part of the song should hit?", ph: "e.g. the hook at 0:45" },
        F.timeline, F.goals, F.budget, F.details),
    ] },
  { key: "instagram", group: "promo", name: "Instagram promotion", blurb: "Your song in a Reel on my Instagram.", price: null, icon: "instagram",
    steps: [
      step("You", F.artist, F.email, { n: "handle", l: "Your Instagram (optional)", ph: "@yourname" }),
      step("The song", F.song, F.release, F.stream, F.demo),
      step("The Reel",
        { n: "format", l: "What kind of post? (pick any)", t: "checks", opts: IG_FORMATS, full: true },
        { n: "collab", l: "Post it as an Instagram collab with your account?", t: "radio", opts: ["Yes", "No", "Not sure"], full: true },
        F.timeline, F.goals, F.budget, F.details),
    ] },
  { key: "cross-platform", group: "promo", name: "Cross-platform campaign", blurb: "One campaign running on TikTok and Instagram.", price: null, icon: "⇄",
    steps: [
      step("You", F.artist, F.email),
      step("The song", F.song, F.release, F.stream, F.demo),
      step("The campaign",
        { n: "volume", l: "How much content?", t: "select", req: true, opts: ["One video on each platform", "2 to 3 videos on each", "A series over a few weeks", "Not sure, suggest something"] },
        { n: "order", l: "Rollout", t: "select", opts: ["Same day on both", "TikTok first", "Instagram first", "Up to Kenny"] },
        { n: "format", l: "Content style (pick any)", t: "checks", opts: MIX_FORMATS, full: true },
        F.goals, F.timeline, F.budget, F.details),
    ] },
  { key: "brand", group: "promo", name: "Brand and product promotion", blurb: "Your brand or product in content made in my voice.", price: null, icon: "★",
    steps: [
      step("You", { n: "brand", l: "Brand name", req: true, ac: "organization" }, { n: "contact", l: "Your name", req: true, ac: "name" }, F.email, F.phone),
      step("The product",
        { n: "product", l: "Product or service", req: true, full: true, ph: "What are we putting in front of people?" },
        { n: "brandlink", l: "Website or link", t: "url", ph: "https://", full: true },
        { n: "objectives", l: "Campaign objectives", t: "textarea", req: true, full: true, ph: "Launch awareness, drive sales, grow your page..." }),
      step("The plan",
        { n: "deliverables", l: "Deliverables (pick any)", t: "checks", opts: BRAND_DELIVERABLES, full: true },
        { n: "platforms", l: "Preferred platforms (pick any)", t: "checks", opts: ["TikTok", "Instagram"], full: true },
        F.budgetReq, F.timeline, F.details),
    ] },
  { key: "custom-campaign", group: "promo", name: "Custom promotional campaign", blurb: "A bigger plan built around your goals.", price: null, icon: "✸",
    steps: [
      step("You", { n: "org", l: "Artist, brand or organization", req: true, ac: "organization" }, { n: "contact", l: "Your name", req: true, ac: "name" }, F.email, F.phone),
      step("The idea",
        { n: "what", l: "What are we promoting?", t: "select", req: true, opts: ["A song or project", "A brand or product", "An event", "Something else"] },
        { n: "link", l: "Link (optional)", t: "url", ph: "https://" },
        { n: "goals", l: "What does success look like?", t: "textarea", req: true, full: true, ph: "The result you want and who you want to reach..." }),
      step("The plan",
        { n: "platforms", l: "Platforms (pick any)", t: "checks", opts: PLATFORMS, full: true },
        { n: "deliverables", l: "Deliverables you have in mind (pick any)", t: "checks", opts: PROMO_DELIVERABLES, full: true },
        F.budgetReq, F.timeline, F.details),
    ] },

  // 02 Book my talent: features
  { key: "song-feature", group: "talent", name: "Song feature", blurb: "A verse or hook from me on your record.", price: 100, icon: "🎤",
    steps: [
      step("You", F.artist, F.email),
      step("The song", F.song, { n: "genre", l: "Genre", ph: "R&B, rap, house..." },
        { n: "file", l: "Music file or link (instrumental or demo)", t: "url", req: true, ph: "Google Drive, Dropbox, SoundCloud...", full: true }),
      step("Direction",
        { n: "part", l: "What do you want from me?", t: "radio", opts: ["A verse", "A hook", "Verse + hook", "Up to you"], req: true, full: true },
        { n: "direction", l: "Creative direction", t: "textarea", req: true, full: true, ph: "What the song is about, the vibe, reference tracks..." },
        { n: "turnaround", l: "Desired turnaround", req: true, ph: "e.g. within 2 weeks" }, F.details),
    ] },
  { key: "feature-social", group: "talent", name: "Song feature + social promotion", blurb: "The feature, plus content promoting the song on my socials.", price: 250, icon: "🔥",
    steps: [
      step("You", F.artist, F.email),
      step("The song", F.song, { n: "genre", l: "Genre", ph: "R&B, rap, house..." },
        { n: "file", l: "Music file or link (instrumental or demo)", t: "url", req: true, ph: "Google Drive, Dropbox, SoundCloud...", full: true }),
      step("Direction",
        { n: "part", l: "What do you want from me?", t: "radio", opts: ["A verse", "A hook", "Verse + hook", "Up to you"], req: true, full: true },
        { n: "direction", l: "Creative direction", t: "textarea", req: true, full: true, ph: "What the song is about, the vibe, reference tracks..." },
        { n: "turnaround", l: "Desired turnaround", req: true, ph: "e.g. within 2 weeks" }),
      step("The promo",
        { n: "platform", l: "Where should I promote it?", t: "radio", opts: PLATFORM_PICK, req: true, full: true },
        { n: "release", l: "Planned release date", t: "date" },
        { n: "goals", l: "Promotional goals", t: "textarea", full: true, ph: "Release-week push, grow your page..." }, F.details),
    ] },

  // 02 Book my talent: Book me to perform
  { key: "live-performance", group: "perform", num: "01", name: "Live music performance", blurb: "Book me to perform my original music at events, concerts, showcases and other live entertainment.",
    includes: ["Live music performances", "Concert appearances", "Music showcases", "Private events", "Special performances"], price: null, icon: "🎤",
    steps: [
      step("You", F.name, F.email),
      step("The event", { n: "event", l: "Event name", req: true }, { n: "date", l: "Event date", t: "date", req: true },
        { n: "venue", l: "Venue", req: true, ph: "Venue name" }, { n: "location", l: "Location", req: true, ph: "City, state" },
        { n: "duration", l: "Performance duration", req: true, ph: "e.g. 30-minute set" }, { n: "audience", l: "Expected audience size", t: "number", ph: "e.g. 300" }),
      step("The show",
        { n: "music", l: "Music requirements", t: "textarea", full: true, ph: "Songs you'd like, sound system, live band or backing tracks, soundcheck time..." },
        F.budgetReq, F.details),
    ] },
  { key: "dj", group: "perform", num: "02", name: "DJ booking", blurb: "Book me to DJ your party, club night, event or launch.",
    includes: ["Club nights", "Parties and private events", "Brand events and pop-ups", "Launches and after-parties", "Custom sets"], price: null, icon: "🎧",
    steps: [
      step("You", F.name, F.email),
      step("The event", { n: "date", l: "Event date", t: "date", req: true }, { n: "location", l: "Location", req: true, ph: "Venue, city" },
        { n: "eventtype", l: "Event type", t: "select", opts: EVENT_TYPES, req: true }, { n: "setlength", l: "Set duration", req: true, ph: "e.g. 2 hours" },
        { n: "audience", l: "Expected crowd size", t: "number", ph: "e.g. 150" }),
      step("The vibe",
        { n: "music", l: "Music preferences", t: "textarea", req: true, full: true, ph: "Genres, eras, must-plays, do-not-plays..." },
        { n: "gear", l: "Equipment at the venue", t: "radio", opts: ["Full DJ setup provided", "Speakers only", "Nothing yet", "Not sure"], full: true },
        F.budgetReq, F.details),
    ] },
  { key: "appearance", group: "perform", num: "03", name: "Appearances", blurb: "Book me to make an appearance at your event or be part of an entertainment opportunity.",
    includes: ["Guest appearances", "Event appearances", "Hosted events, where applicable", "Special appearances", "Creative and entertainment events"], price: null, icon: "✨",
    steps: [
      step("You", F.name, F.email),
      step("The event", { n: "eventtype", l: "Event type", t: "select", opts: EVENT_TYPES, req: true }, { n: "date", l: "Event date", t: "date", req: true },
        { n: "location", l: "Location", req: true, ph: "Venue, city" }, { n: "audience", l: "Expected audience", t: "number", ph: "e.g. 150" }),
      step("The appearance",
        { n: "kind", l: "What type of appearance is requested?", t: "radio", opts: APPEARANCE_TYPES, req: true, full: true },
        { n: "time", l: "Expected time commitment", req: true, ph: "e.g. 2 hours" }, F.budgetReq, F.details),
    ] },
  { key: "promo-appearance", group: "perform", num: "04", name: "Promotional appearances & campaigns", blurb: "Book me for promotional work for brands, artists, events and businesses.",
    includes: ["Brand appearances", "Promotional campaigns", "Event promotions", "Sponsored appearances", "Artist and music promotions"], price: null, icon: "📣",
    steps: [
      step("You", { n: "brand", l: "Brand or organization name", req: true, ac: "organization" }, { n: "contact", l: "Contact name", req: true, ac: "name" }, F.email),
      step("The campaign",
        { n: "campaign", l: "Campaign objectives", t: "textarea", req: true, full: true, ph: "What you're promoting and what you want people to do..." },
        { n: "deliverables", l: "Requested deliverables (pick any)", t: "checks", opts: PROMO_DELIVERABLES, full: true },
        { n: "platforms", l: "Platforms involved (pick any)", t: "checks", opts: PLATFORMS, full: true }),
      step("Timing and budget", { n: "dates", l: "Campaign dates", req: true, ph: "e.g. March 3 to March 17" }, F.budgetReq, F.details),
    ] },
];
// Old links still land somewhere sensible.
const ALIASES = { "song-content": "promote-song", collab: "song-feature", "brand-partnership": "promo-appearance" };

/* ---------------- helpers ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const icon = (name) => `<svg><use href="#i-${name}"/></svg>`;
const priceLabel = (p) => (p == null ? "Request a quote" : `$${p}`);
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const byKey = Object.fromEntries(SERVICES.map((s) => [s.key, s]));
const resolve = (k) => byKey[ALIASES[k] || k];
const home = location.pathname.replace(/book\/(index\.html)?$/, "");

/* ---------------- modal markup ---------------- */
document.body.insertAdjacentHTML("beforeend", `
<dialog class="bm" id="book-modal" aria-labelledby="flow-title">
  <div class="flow">
    <header class="flow__head">
      <div>
        <p class="flow__kicker">Booking request</p>
        <h2 class="flow__title" id="flow-title"></h2>
      </div>
      <span class="price-sticker" id="flow-price"></span>
      <button class="bm__x" type="button" id="flow-close" aria-label="Close. Your answers are saved."><span aria-hidden="true">✕</span></button>
    </header>
    <div class="flow__progress" aria-hidden="true"><span id="flow-bar"></span></div>
    <ol class="flow__steps" id="flow-steps" aria-label="Steps"></ol>
    <p class="bm__resume" id="flow-resume" hidden>Welcome back, your answers are still here. <button class="link-btn" type="button" id="flow-reset">Start over</button></p>
    <form class="flow__form" id="flow-form" novalidate>
      <div class="flow__stage" id="flow-stage"></div>
      <input class="hp" type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true">
      <p class="form-msg" id="flow-msg" role="status" aria-live="polite"></p>
      <footer class="flow__nav">
        <button class="btn btn--ghost-dark" type="button" id="flow-back">Back</button>
        <p class="flow__req"><em aria-hidden="true">*</em> required</p>
        <button class="btn btn--pink" type="button" id="flow-next">Next ${icon("arrow")}</button>
        <button class="btn btn--pink" type="submit" id="flow-send" hidden>Send request ${icon("arrow")}</button>
      </footer>
    </form>
    <div class="done" id="flow-done" hidden tabindex="-1">
      <svg class="done__splat" aria-hidden="true"><use href="#i-splat11"/></svg>
      <p class="done__stamp">Sent ✦</p>
      <h3>You're in. Talk soon.</h3>
      <p>Your request is in my inbox. I'll reply to <b id="done-email"></b> with ideas and next steps.</p>
      <div class="done__ctas">
        <a class="btn btn--black" href="https://open.spotify.com/artist/19pX79hvvGg3JTFmDEccfz" target="_blank" rel="noopener">${icon("spotify")} Follow on Spotify</a>
        <a class="btn btn--ghost-dark" href="https://www.tiktok.com/@itskennymoss" target="_blank" rel="noopener">${icon("tiktok")} Follow on TikTok</a>
      </div>
      <p class="done__links"><a href="${home}book/">See all services</a> · <button class="link-btn" type="button" id="done-close">Close</button></p>
    </div>
  </div>
</dialog>`);

/* ---------------- questionnaire ---------------- */
const modal = $("#book-modal"), form = $("#flow-form"), stage = $("#flow-stage");
let svc = null, steps = [], cur = 0, opener = null;

function fieldHTML(f) {
  const id = `f-${f.n}`, req = f.req ? " required" : "", star = f.req ? ' <em aria-hidden="true">*</em>' : "";
  const reqSr = f.req ? '<span class="sr-only"> (required)</span>' : "";
  const cls = `fld${f.full ? " full" : ""}`;
  if (f.t === "radio" || f.t === "checks") {
    const type = f.t === "radio" ? "radio" : "checkbox";
    return `<fieldset class="${cls} fld--chips"><legend>${esc(f.l)}${star}${reqSr}</legend><div class="chips-in">${f.opts.map((o, i) =>
      `<label class="ci"><input type="${type}" name="${f.n}" value="${esc(o)}"${type === "radio" && i === 0 ? req : ""}> ${esc(o)}</label>`).join("")}</div></fieldset>`;
  }
  let input;
  if (f.t === "textarea") input = `<textarea id="${id}" name="${f.n}" rows="3"${req} placeholder="${esc(f.ph || "")}"></textarea>`;
  else if (f.t === "select") input = `<select id="${id}" name="${f.n}"${req}><option value="">Choose one</option>${f.opts.map((o) => `<option>${esc(o)}</option>`).join("")}</select>`;
  else input = `<input id="${id}" name="${f.n}" type="${f.t || "text"}"${req}${f.ac ? ` autocomplete="${f.ac}"` : ""}${f.ph ? ` placeholder="${esc(f.ph)}"` : ""}${f.t === "number" ? ' min="0" inputmode="numeric"' : ""}>`;
  return `<label class="${cls}" for="${id}"><span>${esc(f.l)}${star}${reqSr}</span>${input}</label>`;
}

/* drafts: answers are kept per service for this browser tab, so closing the
   pop-up by accident (or reloading) never loses them. Cleared after sending. */
const draftKey = () => `km-book-${svc.key}`;
function saveDraft() {
  if (!svc || form.hidden) return;
  const data = {};
  for (const el of form.elements) {
    if (!el.name || el.name === "_honey") continue;
    if (el.type === "radio" || el.type === "checkbox") { if (el.checked) (data[el.name] ||= []).push(el.value); }
    else if (el.value) data[el.name] = el.value;
  }
  try { sessionStorage.setItem(draftKey(), JSON.stringify({ step: cur, data })); } catch (_) {}
}
function loadDraft() {
  try { return JSON.parse(sessionStorage.getItem(draftKey()) || "null"); } catch (_) { return null; }
}
function clearDraft() { try { sessionStorage.removeItem(draftKey()); } catch (_) {} }
function applyDraft(d) {
  for (const el of form.elements) {
    if (!el.name || !(el.name in d.data)) continue;
    const v = d.data[el.name];
    if (el.type === "radio" || el.type === "checkbox") el.checked = [].concat(v).includes(el.value);
    else el.value = v;
  }
}

function build(fresh) {
  steps = [...svc.steps, { title: "Review", review: true }];
  $("#flow-title").textContent = svc.name;
  $("#flow-price").textContent = priceLabel(svc.price);
  $("#flow-price").classList.toggle("price-sticker--quote", svc.price == null);
  $("#flow-steps").innerHTML = steps.map((s, i) => `<li><span>${i + 1}</span> ${esc(s.title)}</li>`).join("");
  stage.innerHTML = steps.map((s, i) => `<fieldset class="flow__step" data-step="${i}" hidden><legend class="flow__legend">${esc(s.title)}</legend><div class="flow__grid">${s.review ? '<div class="review full" id="review"></div>' : s.fields.map(fieldHTML).join("")}</div></fieldset>`).join("");
  form.reset();
  $("#flow-done").hidden = true; form.hidden = false;
  const d = fresh ? null : loadDraft();
  $("#flow-resume").hidden = !d;
  if (d) applyDraft(d);
  showStep(d ? Math.min(d.step, steps.length - 1) : 0, 1, false);
}

function open(key, from) {
  const s = resolve(key);
  if (!s) return false;
  svc = s; opener = from || document.activeElement;
  build(false);
  document.querySelectorAll("[data-service]").forEach((b) => (b.closest(".svc-btn, .pf") || b).classList.toggle("is-picked", resolve(b.dataset.service) === svc));
  if (!modal.open) modal.showModal ? modal.showModal() : modal.setAttribute("open", "");
  document.documentElement.classList.add("bm-open");
  const url = new URL(location.href); url.searchParams.set("service", svc.key);
  history.replaceState(null, "", url);
  setTimeout(() => focusFirst(), reduceMotion ? 0 : 60);
  return true;
}
function focusFirst() {
  const first = stage.querySelector(".flow__step:not([hidden]) input:not([type=hidden]), .flow__step:not([hidden]) select, .flow__step:not([hidden]) textarea");
  (first || $("#flow-close")).focus({ preventScroll: true });
}
function close() {
  if (!form.hidden) saveDraft();
  modal.close ? modal.close() : modal.removeAttribute("open");
}
modal.addEventListener("close", () => {
  document.documentElement.classList.remove("bm-open");
  const url = new URL(location.href); url.searchParams.delete("service");
  history.replaceState(null, "", url.pathname + url.search + url.hash);
  if (opener && opener.focus) opener.focus({ preventScroll: true });
});
// Esc closes too: keep answers first.
modal.addEventListener("cancel", () => { if (!form.hidden) saveDraft(); });
// click on the dimmed overlay (outside the card) closes
modal.addEventListener("mousedown", (e) => { modal._downOnBackdrop = e.target === modal; });
modal.addEventListener("click", (e) => { if (e.target === modal && modal._downOnBackdrop) close(); });

function setMsg(t, kind) { const m = $("#flow-msg"); m.textContent = t; m.className = `form-msg${kind ? " " + kind : ""}`; }
function showStep(n, dir, focus = true) {
  cur = n;
  stage.querySelectorAll(".flow__step").forEach((s, i) => {
    s.hidden = i !== n;
    if (i === n && !reduceMotion) { s.classList.remove("in-fwd", "in-back"); void s.offsetWidth; s.classList.add(dir < 0 ? "in-back" : "in-fwd"); }
  });
  $("#flow-steps").querySelectorAll("li").forEach((li, i) => { li.classList.toggle("on", i <= n); li.toggleAttribute("aria-current", i === n); });
  $("#flow-bar").style.width = `${((n + 1) / steps.length) * 100}%`;
  $("#flow-back").style.visibility = n ? "visible" : "hidden";
  $("#flow-next").hidden = n === steps.length - 1;
  $("#flow-send").hidden = n !== steps.length - 1;
  setMsg("");
  if (steps[n].review) buildReview();
  modal.querySelector(".flow").scrollTop = 0;
  if (focus) focusFirst();
}

function collect() {
  const fd = new FormData(form), out = [["Service", svc.name], ["Price", priceLabel(svc.price)]];
  steps.forEach((s) => (s.fields || []).forEach((f) => {
    const v = f.t === "checks" ? fd.getAll(f.n).join(", ") : String(fd.get(f.n) || "").trim();
    if (v) out.push([f.l.replace(/ \(.*\)$/, ""), v]);
  }));
  return out;
}
const emailOf = () => String(new FormData(form).get("email") || "").trim();
function buildReview() {
  $("#review").innerHTML = `<dl>${collect().map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>
    <p class="hint">Look it over, then send. Use Back to change anything. Prices are estimates until Kenny confirms. No set number of views or engagement is promised, and sponsored content is disclosed as an ad.</p>`;
}
function stepValid() {
  const step = stage.querySelector(`.flow__step[data-step="${cur}"]`);
  const fields = [...step.querySelectorAll("input,select,textarea")];
  fields.forEach((el) => el.closest(".fld")?.classList.toggle("is-bad", !el.checkValidity()));
  const bad = fields.find((el) => !el.checkValidity());
  if (!bad) return true;
  setMsg("Fill in the highlighted field first.", "err");
  bad.reportValidity();
  return false;
}
stage.addEventListener("input", (e) => {
  const f = e.target.closest(".fld");
  if (f && f.classList.contains("is-bad") && e.target.checkValidity()) f.classList.remove("is-bad");
  saveDraft();
});
stage.addEventListener("change", saveDraft);

/* ---------------- events ---------------- */
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-service]");
  if (!b || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button > 0) return;
  if (open(b.dataset.service, b)) e.preventDefault();
});
$("#flow-close").addEventListener("click", close);
$("#done-close").addEventListener("click", close);
$("#flow-reset").addEventListener("click", () => { clearDraft(); build(true); focusFirst(); });
$("#flow-next").addEventListener("click", () => { if (stepValid()) { showStep(cur + 1, 1); saveDraft(); } });
$("#flow-back").addEventListener("click", () => { showStep(Math.max(0, cur - 1), -1); saveDraft(); });

function mailtoFor(rows) {
  const body = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  return `mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent(`${svc.name} request`)}&body=${encodeURIComponent(body)}`;
}
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  // Enter in a field moves to the next step; only the review step sends.
  if (cur < steps.length - 1) { if (stepValid()) { showStep(cur + 1, 1); saveDraft(); } return; }
  const rows = collect(), email = emailOf(), send = $("#flow-send");
  const done = () => {
    clearDraft();
    $("#done-email").textContent = email || "your email";
    form.hidden = true; $("#flow-resume").hidden = true; $("#flow-done").hidden = false;
    $("#flow-steps").querySelectorAll("li").forEach((li) => li.classList.add("on"));
    $("#flow-bar").style.width = "100%";
    $("#flow-done").focus();
  };
  if (form.elements._honey.value) return done(); // bots fill hidden fields
  send.disabled = true; setMsg("Sending...");
  try {
    const fd = new FormData(form);
    const who = fd.get("artist") || fd.get("brand") || fd.get("org") || fd.get("name") || fd.get("contact") || "";
    const payload = { _subject: `${svc.name} request${who ? ` from ${who}` : ""}`, _template: "table", _captcha: "false", _replyto: email };
    rows.forEach(([k, v]) => (payload[k] = v));
    const r = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || String(j.success) !== "true") throw new Error(j.message || `HTTP ${r.status}`);
    done();
  } catch (err) {
    const m = $("#flow-msg");
    m.className = "form-msg err";
    m.innerHTML = `That didn't go through. <a href="${mailtoFor(rows)}">Email it instead</a> or <button class="link-btn" type="button" id="copy-email">copy Kenny's email</button>.`;
    $("#copy-email").addEventListener("click", async (ev) => {
      try { await navigator.clipboard.writeText(BOOKING_EMAIL); ev.target.textContent = "copied!"; } catch (_) { ev.target.textContent = BOOKING_EMAIL; }
    });
  } finally { send.disabled = false; }
});

/* deep link: ?service=key opens that form */
const asked = new URLSearchParams(location.search).get("service");
if (asked) open(asked, null);

window.KMBooking = { SERVICES, open, priceLabel, icon, esc };
})();
