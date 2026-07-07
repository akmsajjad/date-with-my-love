# Romantic Date Invitation Website 💌

A responsive, playful date-invitation website inspired by the interaction in the supplied video. It is built with plain HTML, CSS, and JavaScript, so it works perfectly on GitHub Pages with no build step.

![Website preview](assets/preview.png)

## Features

- Playful “No” button that runs away
- Animated multi-step invitation flow
- Date and time picker
- Dinner-vibe selection
- Final date summary with copy button
- Floating hearts and confetti
- Mobile responsive and keyboard accessible
- Easy personalization in one file

## Personalize it

Open `config.js` and change:

```js
partnerName: "My Love",
inviterName: "Your Husband",
pickupMessage: "Be ready — I’m coming to get you 💕",
```

To use your own photo:

1. Add the image to the `assets` folder, for example `assets/our-photo.jpg`.
2. Change `photoUrl` in `config.js`:

```js
photoUrl: "assets/our-photo.jpg"
```

## Preview locally

You can open `index.html` directly, or run a simple local server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a new GitHub repository.
2. Upload all files from this folder to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose the `main` branch and `/ (root)` folder, then click **Save**.
6. GitHub will provide the live website URL after deployment.

## Files

- `index.html` — page structure
- `styles.css` — design and animation
- `script.js` — interactions
- `config.js` — personalization settings
- `assets/heart.svg` — favicon

## License

MIT — use and personalize freely.
