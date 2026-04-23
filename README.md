# AI Creator Workbook — Deployment Guide

## What's in this folder

- **index.html** — The hub page (this is where buyers land)
- **board-1.html** — Find Your Pocket (topic worksheets + scanner)
- **board-2.html** — Execute the System (AI tools + thumbnail swipe file)
- **board-3.html** — Build Your Escape (calculator + 90-day plan)
- **blueprint.html** — $10K/mo AI YouTube Blueprint ($47 order bump bonus)
- **styles.css** — Shared stylesheet (matches Claude Cowork aesthetic)
- **script.js** — Interactivity (prompt toggles, copy buttons, live calculator, checklists)
- **thumbs/** — Empty folder — drop your thumbnail swipe file images here

## Order Bump Checkout Copy

Use this on the checkout page for the $47 order bump:

> **🔥 ADD THE $10K/mo AI YOUTUBE BLUEPRINT — $47**
>
> The complete AI stack for building a $10K/mo YouTube channel in 2026 — whether you're on camera, faceless, or hybrid. You'll see how to structure the channel, script with AI that doesn't sound AI-written, generate voices that don't sound robotic, build thumbnails, and run the whole thing solo using the same AI tools covered in the workshop.
>
> If you skip this and try to figure out AI YouTube on your own, you'll waste months on scripts that read like ChatGPT vomit, voices that sound robotic, and thumbnails that scream "fake." This blueprint solves every one of those problems before you hit them.
>
> ☑ YES — Add the AI YouTube Blueprint to my order for +$47

## Offer Stack Summary

- **$27 base** — AI Creator Workbook
- **+$47 bump** — $10K/mo AI YouTube Blueprint
- **Total: $74** — Full package
- **Downsell: $34** — Workbook only (if they bail on checkout)

When someone bumps, they should get the hub link + the blueprint link. The blueprint links back to the hub so they can navigate between all 4 pages (hub + 3 boards + blueprint).

---

## Deployment to GitHub Pages (same as your Cowork board)

1. Create a new repo on GitHub named something like `ai-creator-workbook`
2. Upload all files from this folder into the repo root
3. Go to repo Settings → Pages → Source: "Deploy from a branch" → Branch: `main` / root
4. Wait 1-2 minutes
5. Your URL will be: `https://justinstarrett7-droid.github.io/ai-creator-workbook/`

That one URL is what you give buyers. From the hub, they navigate to all 3 boards.

---

## Adding Your Thumbnails (Board 2 Section 4)

The Thumbnail Formula Swipe File has 6 placeholder cards in `board-2.html`. Each card has text like `[Thumbnail Image 01 — Replace with actual image]`.

To swap in real images:

1. Name your images `thumb-01.jpg` through `thumb-06.jpg` (or .png)
2. Drop them in the `thumbs/` folder
3. Open `board-2.html` in any text editor
4. Find each placeholder div (search for `[Thumbnail Image`)
5. Replace the text content with an image tag. Example:

**Before:**
```html
<div class="thumb-image">
    [Thumbnail Image 01 — Replace with actual image]
</div>
```

**After:**
```html
<div class="thumb-image">
    <img src="thumbs/thumb-01.jpg" alt="Thumbnail Formula 01">
</div>
```

The styling is already set up to display the image correctly — 16:9 aspect ratio, fills the card, no distortion.

---

## If You Want to Edit Copy

All the text is plain HTML, easy to edit in any editor (VS Code, Sublime, Notepad++, even Notepad).

**Where to find things:**

- Hub hero copy → `index.html`, search for "Welcome in"
- Chris case study → `board-3.html`, search for "Chris was brand new"
- Any testimonial → search the buyer's first name across all three board files
- Workshop details (April 30, 6pm Central) → appears in `index.html`, `board-1.html`, `board-3.html`

---

## Calculator Customization

The AdSense calculator in `board-3.html` uses the standard YouTube math (CPM × 0.55 = RPM). The timeline estimates are baked into `script.js`. If you want to tune them:

Open `script.js`, find the `calculate()` function. The timeline logic is at the bottom of that function — you can adjust the thresholds and messages.

---

## Testing Locally

Before you deploy to GitHub Pages, you can open `index.html` directly in any browser to preview everything. All interactivity (calculator, prompt toggles, copy buttons, checklists) works offline.

---

## What to Update Before Launch

- [ ] Drop in your 6 thumbnail images in `thumbs/` folder
- [ ] Replace the 6 `[Thumbnail Image XX]` placeholders in `board-2.html`
- [ ] Verify the April 30 workshop details match your actual event (currently set to April 30, 6pm Central, 90+ min)
- [ ] Test the calculator with your own numbers to make sure the output feels right
- [ ] Optional: add your own email/contact footer if you want

That's it. Upload to GitHub Pages and you're live.
