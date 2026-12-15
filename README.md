# Project Reel

A sleek, minimal project gallery for Squarespace 7.1 (Fluid Engine). The section pins and a row of images slides sideways as visitors scroll down. Hover an image and a panel opens underneath it with the project's details, pulled from the blog post. On phones it becomes a swipeable row with the details showing.


## Placing it (new in v1.1)
By default the reel lives **inside the Code Block**: drag and resize the block in Fluid Engine to place it, e.g. along the bottom of the screen. The images fill the block's height (minus the caption) and slide within its width. In Edit mode the block shows a dashed "PROJECT REEL" placeholder.

| Setting | What it does |
|---|---|
| `data-fit` | `block` (default) = inside the Code Block, `section` = the old full-section overlay |
| `data-bleed` | `on` = images slide in from/off the screen edges instead of being cropped at the block's sides (first image still lines up with the block) |
| `data-height` | `fill` (default) = fill the block, or a size: `40` (% of screen height) or `320px` |
| `data-vary` | `on` = mixed image sizes, `off` = all the same |
| `data-vary-amount` | How different the sizes get (0.3 = smallest is 30% smaller) |
| `data-align` | With variation: line images up along the `bottom` (default), `top` or `center` |


## Grow into the post (new in v1.2)
Click an image and it grows from its spot to fill the screen, then the blog post opens with that same image full screen at the top and the post text scrolling up beneath it.

1. **Footer:** as above. On by default (`data-open="grow"`); set `data-open="link"` for plain links. `data-grow-speed` = how long the grow takes in ms (1400).
2. **Header** (Settings → Developer tools → Code injection → Header), so the post page is ready before it shows:

```html
<!-- Project Reel: full-screen image at the top of gallery posts -->
<script src="https://cdn.jsdelivr.net/gh/sq-assets/project-reel@v1.6.1/post.js"
  data-collections="/gallery"
  data-parallax="0.35"
  data-hide-image="on"
  data-back="on"
  data-back-text="Back"
  data-back-url="/"
  data-back-position="top-left"
  data-back-style="nav"></script>
```

| Setting | What it does |
|---|---|
| `data-collections` | Which blogs get the full-screen image on their posts, comma separated |
| `data-parallax` | How much slower the image scrolls than the text (`0.35`); `off` = scrolls normally |
| `data-hero-inset` | Gap in px round the hero image (blank/0 = full-bleed). The top gap starts below your header |
| `data-hero-radius`, `data-hero-border` | Rounded corners (e.g. `20`) and a border (e.g. `1px solid #383838`) for the hero image |
| `data-back` | `on` = a "← Back" button on each post. Returns visitors to the same spot in the reel if they came from it, otherwise goes to `data-back-url` |
| `data-back-text`, `data-back-url` | Button text ("Back") and where it goes (`/`) |
| `data-back-style` | `nav` (default) = copies your header navigation links (font, size, weight, spacing, caps, colour) and lines up with them; `pill` = nav font in a rounded pill that sits just below the header (on the image when it's framed); `button` = looks exactly like your site's own Squarespace buttons (Site Styles → Buttons), just below the header; `text` = plain link |
| `data-back-button` | With `button`: which of your button styles, `primary` (default), `secondary` or `tertiary` |
| `data-back-button-size` | With `button`: `small` (default), `medium` or `large` |
| `data-back-bg`, `data-back-border` | Pill only: background colour and 1px border colour (border defaults to the text colour) |
| `data-back-below`, `data-back-gap` | `on` = put a `nav`-style link below the header too; gap below the header in px (16) |
| `data-back-position` | `top-left` (default) or `top-right`, level with your nav links; `bottom-left`, `bottom-right`. On phones, top positions sit just below the header |
| `data-back-font`, `data-back-font-size`, `data-back-color`, `data-back-letter-spacing`, `data-back-uppercase` (`on`/`off`), `data-back-hover-color` | Optional overrides. Blank = match the nav |
| `data-back-blend` | `on` = inverts against whatever's behind it (white text recommended) |
| `data-back-offset`, `data-back-arrow` | Distance from the top in px (blank = level with the nav); `off` hides the ← |
| `data-hide-image` | `on` = hide the post's own copy of the same image so it isn't shown twice |

Links that go elsewhere (a Source URL on another site, or `data-link-new-tab="on"`) open normally. Works best with a transparent header over the top of the page.

## Content
A blog, one post per project:
- **Thumbnail:** the image (its focal point is respected)
- **Title:** shown under the image
- **Excerpt:** the text in the hover panel
- **Categories / tags:** small label line in the panel
- **Source URL:** where the image and "View project" link go (otherwise the post itself)

## Install
**Footer** (Settings → Developer tools → Code injection → Footer):
```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/sq-assets/project-reel@v1.6.1/effect.css">
<script src="https://cdn.jsdelivr.net/gh/sq-assets/project-reel@v1.6.1/effect.js"></script>
```

**Code Block** in the section (set the section to fill the screen):
```html
<div class="reel"
  data-collection="/portfolio"
  data-order="newest"
  data-max="12"
  data-height="48"
  data-y="14"
  data-gap="32"
  data-radius="10"
  data-border="1px solid #111111"
  data-info="hover"
  data-dim="0.35"
  data-numbers="on"
  data-link="on"
  data-link-text="View project"
  data-speed="1"
  data-hold="0.3">
</div>
```

## Settings
| Setting | What it does |
|---|---|
| `data-collection` | The blog to pull from |
| `data-order` | `newest` (default) or `oldest` first |
| `data-max` | How many projects (default 12) |
| `data-height` | Image height, % of screen height (default 48) |
| `data-ratio` | Image shape, e.g. `4/5` or `16/10`. `auto` (default) keeps each image's own shape |
| `data-y` | How far down the row sits, % of the section (default 14) |
| `data-gap` | Space between images in px (default 32) |
| `data-padding` | Space at the start and end of the row (default `5vw`) |
| `data-radius` / `data-border` | Corner rounding (px) and border, e.g. `1px solid #111111` |
| `data-zoom` | How much the image grows on hover (default `1.04`, `1` = none) |
| `data-info` | `hover` (default) = panel opens on hover, `always` = always open, `off` = no panel |
| `data-dim` | Opacity of the other images while one is hovered (default `0.35`, `off` = no dimming) |
| `data-captions` / `data-numbers` | `off` hides the title line / the 01, 02 numbers |
| `data-excerpt` / `data-tags` / `data-more` | `off` hides that part of the panel |
| `data-link` | `off` = images and panels don't link anywhere |
| `data-link-text` / `data-link-color` | The link wording and colour |
| `data-link-new-tab` | `on` opens links in a new tab |
| `data-text-color` | Text colour |
| `data-title-size` / `data-text-size` | Title line and panel text sizes (default `.78rem` / `.9rem`) |
| `data-font-name` | Font for the title line (default: your heading font) |
| `data-uppercase` | `off` keeps titles as typed |
| `data-speed` | Higher = the row moves faster (less scrolling) |
| `data-hold` | How long it stays pinned at the end, in screens (default 0.3) |
| `data-mobile` | `swipe` (default) = phones get a swipeable row; `scroll` = phones slide sideways as you scroll down, like desktop |
| `data-height-mobile`, `data-y-mobile`, `data-gap-mobile` | With `scroll`: by default the strip sits where the Code Block is in your phone layout and fills its height. Or set a fixed image height (% of screen or px), a fixed position (% from top), and the gap in px (16) |
| `data-width-mobile` / `data-ratio-mobile` | Phone card width (% of screen, default 78) and shape (default `4/5`) |
| `data-mobile-break` | Screen width below which the phone layout is used (default 768) |

The effect steps aside in the editor so you can edit the section as normal.

### Linking an image to a normal page
`data-links="about bea=/about, the studio=/studio"` sends the image with that title (not case-sensitive) to any page you choose instead of its portfolio page. The grow / heart opening still plays, and a page with the split hero picks the photo up on arrival.

### Hover look
- `data-hover="heart"` heart on hover: `data-heart-text="open"`, `data-heart-size="120px"`, `data-heart-color`, `data-heart-text-color`, `data-heart-glow` + `data-heart-glow-size="25"`
- `data-image-glow="#E8A6D6"` + `data-image-glow-size="25"` glow round the image on hover
- `data-info="hover"` shows the intro under the image on hover; `data-more="off"` hides the View project link
- Intro text: the post's excerpt, or type it in the Code Block: `<p data-for="about bea">Your words</p>`
- Intro look: `data-excerpt-style="p1"` (or p2 / p3) copies your site paragraph style; `data-excerpt-width="420"` lets it run wider than the image; `data-excerpt-case="uppercase"`; `data-excerpt-font`, `data-excerpt-size`, `data-excerpt-color`, `data-excerpt-weight` override
- `data-feature="meet bea"` that image always shows at full height (comma-separate for more); `data-feature-ratio="3/4"` sets its shape; `data-feature-size="1.5"` makes it that many times taller than the others

### Arrival on normal pages (arrive.js)
Header (best, so the photo shows from the first frame) or Footer: `<script src="./project-reel@VERSION/arrive.js" data-pages="/about,/contact"></script>`
When someone clicks a reel image that links to one of those pages, the page opens with that photo full screen, which shrinks into the left half (data-side="right" for right) while the first section glides up beside it. If the first section already pins (e.g. scroll-scrawl), the photo gets its own space above it instead. Visiting the page any other way shows it as normal. Lay the first section out with your content in the other half (like a normal Fluid Engine layout). data-shift="on" squeezes a full-width section into the other half for you instead. Also: data-radius, data-gap, data-back-text, data-back-bg. `data-always="/about=IMAGE URL"` makes a page always open with that photo, however people arrive. Reel arrivals to pages not in data-pages just fade the photo away as the page opens (the Back pill only shows when they came from the reel).
- Phones: `data-mobile-align="top"` sits the strip just under the header and shrinks the section to fit (`data-mobile-top="16"` gap); `data-mobile-align="bottom"` pins the strip to the bottom of the screen (`data-mobile-bottom="24"` gap in px); add `data-mobile-fill` to make the pinned section the full screen height, so the title above the strip pins with it instead of sitting over the section above; `data-mobile-start="meet bea"` starts the strip with that image in the middle
- Phones: the image in the middle of the screen shows its intro, the size of the caption, right aligned (`data-mobile-excerpt-size`, `data-mobile-excerpt-align="left|center|right"`; photos keep their size and a long intro ends with …, `data-mobile-info="off"` to hide); `data-mobile-keep="on"` (with bottom align) holds the sections above the reel in place until the images finish
- `data-cutout="on"` no grey box behind transparent images (laptop cut-outs) and the hover glow follows their shape
- `data-images="one page website=/s/laptop.webp"` use an uploaded file for that title instead of the post thumbnail; thumbnails become stills on upload, files keep animated WebPs moving
- Phones, simplest: leave out `data-mobile-align` and the strip sits exactly where the Code Block is in your mobile layout, at the block's height. `data-mobile-keep="on"` works with this too.
- `data-heart-position="top-right"` (or top-left) puts the heart on that corner of the image, just over the edge
- `data-keep="on"` (desktop) holds the sections above the reel in place with it until the images finish, like `data-mobile-keep`
- `data-mobile-nudge="-20"` moves the phone strip up (negative) or down by that many px from the Code Block's position
- `data-position="bottom"` puts the strip at the bottom of the first screen on desktop and phones (`data-bottom="24"` gap). With `data-keep` / `data-mobile-keep` the sections above stay put until the images finish. Photos only shrink if they can't fit.
- `data-heart-text-size="10px"` sets the size of the word in the heart (otherwise it scales with the heart)
- `data-hover="title"` shows the title over the image on hover on a pink highlight (`data-hover-title-bg`, `data-hover-title-color`, `data-hover-title-size`, `data-hover-title-font`); phones show it on the middle image
- `data-hover="heart-cursor"` one heart follows the mouse over the images showing that image title; on phones the middle image shows its heart
- `data-grow-only="meet bea"` only those titles grow open; the other images open their page straight away
- `data-heart-photo="none"` with `data-open="heart"`: every image opens in a solid heart, and the page it opens then appears through a heart-shaped window growing out of that colour (needs arrive.js on the site).
- `data-heart-photo="meet bea"` with `data-open="heart"`: only those titles show their photo in the opening heart; the rest open in a solid heart (`data-heart-fill`, default #E8A6D6) with no photo carried onto the page
- `data-links="portfolio=#SECTION-ID"`: a link starting with # glides down to that section on the same page (an element id, or a Squarespace section id)
- `data-reveal="heart"` (with `data-keep` / `data-mobile-keep`): the section above (your headline) fills the screen and the reel shows through a small heart that grows to fill the screen as you scroll, then the laps start. the heart starts where the Code Block sits, at its size (or set `data-reveal-size` start width px and `data-reveal-y` % down the screen), `data-reveal-length` (screens of scroll for the grow), `data-reveal-glow` (colour) and `data-reveal-glow-size` (px)
