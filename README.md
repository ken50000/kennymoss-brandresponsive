# ITS KENNY MOSS: responsive website

The responsive edition of the Kenny Moss site, tuned for iPhone, iPad (portrait and landscape) and desktop. It is a separate copy of [ken50000/brand-website](https://github.com/ken50000/brand-website) (as of its PR 8); the original site and its repository are unchanged.

Live: https://ken50000.github.io/kennymoss-brandresponsive/

## Responsive layer
- `responsive.css` loads after the other stylesheets on both pages. Desktop (1100px and wider) keeps the original layout; the file only adds phone (up to 699px), tablet (700 to 1099px) and touch-landscape rules.
- `responsive.js`: keeps the mobile menu flush under the nav, numbers the menu links, closes the menu on Esc or when an iPad rotates to landscape.
- Booking pop-up: bottom sheet on phones, centered card with margins on iPads, unchanged on desktop.
- Publishing: GitHub Pages serves the `gh-pages` branch. `.github/workflows/publish.yml` copies `main` to `gh-pages` on every push, so just push to `main`.
- Tested at 375, 393, 440, 744, 820, 1024 (portrait), 1133, 1180, 1366 (landscape) and 1440 wide.

Static site for Kenny Moss (artist, creator): Spotify music, TikTok and Instagram, and requests for features, music promotion and brand promotion.

No build step. Open `index.html` or serve the folder (e.g. `python3 -m http.server`).

## Files
- `index.html`: homepage (poster intro, About, content, stats, Work With Me + promo packages, music, more from Kenny)
- `book/`: the booking page at `/book` (`book/index.html`, `book/book.css`, `book/book.js`). The booking pop-up is `book/booking.js` + `book/booking.css`, loaded on both pages: edit services, prices and questionnaire questions there
- `assets/poster/`: photocopy cutouts and textures for the poster intro, made from the photos in `assets/img/`
- `styles.css`: all styling, animations and mobile layout
- `main.js`: **edit here** to update releases (`RELEASES`), the singles list (`TRACKS`)
- `assets/img/`: photos from Kenny's Instagram

## Official links
- Instagram: https://www.instagram.com/itskennymoss
- TikTok: https://www.tiktok.com/@itskennymoss
- Spotify: https://open.spotify.com/artist/19pX79hvvGg3JTFmDEccfz

## Adding a new release
Copy the release's Spotify link (e.g. `https://open.spotify.com/album/<ID>`), then add a line to the top of `RELEASES` in `main.js`. For the cover, open `https://open.spotify.com/oembed?url=<release link>` and copy the last 24 characters of `thumbnail_url` into `cover("...")`.

## Booking page
`/book` shows two categories: 01 Promote something, then 02 Book my talent (song features plus the "Book me to perform" cards: live music performance, DJ booking, appearances, promotional appearances and campaigns). Picking a service (on /book or from a homepage button with `data-service`) opens its own step-by-step questionnaire in a pop-up, with a review screen. Answers are kept for the browser tab if the pop-up is closed. Services, prices, questions and the booking email live in `book/booking.js`. Link straight to a service with `book/?service=<key>` (keys are in `SERVICES` in `book/booking.js`).

Requests are posted to [FormSubmit](https://formsubmit.co), which emails them to `BOOKING_EMAIL` (set in `book/booking.js`). The first request ever sent triggers a one-time "Activate form" email from FormSubmit to that inbox; click it once and requests flow normally. After activating, you can swap the address in `FORM_ENDPOINT` for the random alias FormSubmit gives you so the email isn't in the page source. If sending fails, the form offers a pre-filled email and a copy-address button instead.
