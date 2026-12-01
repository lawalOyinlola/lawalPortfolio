---
title: "Happy new month: December 2026"
platform: linkedin
series: standalone
companion_to: none
status: posted
posted_url: https://lnkd.in/p/e6EZSAZr
posted_date: 2026-12-01
---

# LinkedIn: happy new month, December 2026

Post with one image: `card.jpg` (2160×2700, 4:5 portrait, about 0.5 MB). The render command also
writes a lossless `card.png` (about 5 MB), which is not committed. Source: `card.html` (HTML, CSS
and canvas, seeded so each render is identical).
Edit the HTML and re-render, never the image:

```bash
(
  cd content/linkedin/happy-new-month-december-2026 &&
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars \
    --force-device-scale-factor=2 --window-size=1080,1350 --virtual-time-budget=3000 \
    --screenshot="$PWD/card.png" "file://$PWD/card.html" &&
  python3 -c "from PIL import Image; Image.open('card.png').convert('RGB').save('card.jpg', quality=92, optimize=True, progressive=True)"
)
```

## Copy this

```text
Happy new month. December is the last month of 2026's session, and there is no refresh token.

So I'm running an access review on my own year. What I said I'd do in January, what actually shipped, and which goals still hold access they haven't used since March. Those get revoked, no exceptions.

Whatever is still on your list, you have 31 days before the session expires. Make them count, and log out of 2026 properly.

#HappyNewMonth #CyberSecurity #IdentityAndAccessManagement
```

## Image alt text

```text
A night scene in deep green with out-of-focus golden fairy lights and falling snow. A string of lights runs across the top, and a glossy red padlock hangs from it like a Christmas ornament. Headline: "Happy new month, December 2026". In the middle, a frosted-glass browser window titled "year.2026 / session" reads "Your 2026 session is about to expire." Time remaining: 31 days, with a progress bar almost full, labelled 334 of 365 days used, expiring 31-12-2026 at 23:59. Two buttons: "Stay signed in", struck through, with "no refresh token" under it, and "Make it count" in glowing red. Below: "December access review: revoke every goal that hasn't logged in since March." Signed Lawal Oyinlola, with logout(2026) in the corner.
```

## Alternative: generate it in Gemini or Google Flow

If a fully generated image is wanted instead of the rendered card, use this prompt. Generated text is
often misspelt, so check every word before posting, or generate without text and add the words after.

```text
Vertical 4:5 photorealistic festive night scene, cinematic, shallow depth of field. Deep evergreen and near-black background filled with soft out-of-focus golden, warm-white and a few red fairy-light bokeh circles, light snow falling, subtle film grain and vignette. A string of small warm Christmas bulbs sags across the top of the frame. Hanging from it on a thin gold ribbon, top right: a glossy red padlock Christmas ornament with a polished gold shackle and a black keyhole, catching a bright specular highlight.

Centre: a floating frosted-glass macOS-style browser window with rounded corners and red, yellow and green window dots, address bar text "year.2026 / session". Inside, clean bold white sans-serif text: "Your 2026 session is about to expire." Below it a small label "TIME REMAINING" and a huge glowing coral-red "31 days". A thin progress bar almost full, gold fading to red. Two buttons: a dashed outline button with struck-through text "Stay signed in" and small monospace text "no refresh token", and a solid glowing red button "Make it count".

Top left headline in elegant serif: small spaced gold capitals "HAPPY NEW MONTH", then large cream "December" and gold italic "2026". Bottom text: "December access review: revoke every goal that hasn't logged in since March."

Mood: warm, witty, premium, cosy tech. No people, no logos, no extra text, every word spelt exactly as given.
```

## Notes

- Posted 2026-12-01: https://lnkd.in/p/e6EZSAZr
- Drafted 2026-12-01 at Lawal's request: short, witty, identity-phrased.
- Redrawn the same day: Lawal asked for a richer image, not flat SVG art. The card is now a lit
  photographic-style scene (bokeh, light string, padlock ornament, frosted glass, grain) built in
  HTML and canvas, with the text kept as real type so every word is spelt right.
- The joke runs on identity terms a non-specialist still gets: a session that expires, no refresh token,
  an access review, and revoking access nobody has used.
- The progress bar is to scale: 1 December is day 335, so 334 of 365 days are used and 31 remain.
- A visual direction of its own (memory: each post its own look). No IAM ⅃AWA⅃ LTD wordmark: a
  personal greeting, signed by name.
