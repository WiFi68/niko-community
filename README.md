# N i k ø's Community — Orientation Portal

A responsive, purple-themed onboarding website for the Discord community. Built with plain HTML, CSS, and JavaScript — no build tools or external dependencies required.

## Files

- `index.html` — page structure and orientation content
- `styles.css` — responsive styling and color system
- `script.js` — navigation, orientation quiz, Discord invite, and widget popup

## 1. Add the Discord invite and server ID

Open `script.js` and edit the `CONFIG` object near the top:

```js
const CONFIG = {
  inviteUrl: "https://discord.gg/YOUR_INVITE_CODE",
  serverId: "YOUR_NUMERIC_SERVER_ID"
};
```

Use a real invite link in `inviteUrl`. The site will show a friendly reminder until one is configured.

To get the server ID:

1. Enable **Developer Mode** in Discord's Advanced settings.
2. Right-click (or long-press) the server icon.
3. Select **Copy Server ID**.
4. Paste the numeric ID into `serverId`.

### Enable the Discord server widget

The widget preview needs to be enabled in Discord:

1. Open the server's **Server Settings**.
2. Open **Widget**.
3. Enable **Server Widget**.
4. Save your changes, if Discord asks.

The page opens the Discord widget inside a styled popup. The popup can be customized, but the contents of Discord's embedded iframe are controlled by Discord.

## 2. Publish with GitHub Pages

1. Open this repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **main** and folder **/(root)**.
5. Save.

After GitHub Pages finishes publishing, the project site should be available at:

`https://wifi68.github.io/niko-community/`

It can take a little while for the first deployment to appear. Check the Pages section for the published URL and deployment status.

## 3. Customize the site

You can edit the channel descriptions, rules, copy, and layout directly in `index.html`.

The main colors are CSS variables at the top of `styles.css`:

- `--purple` — royal purple
- `--orchid` — magenta-leaning purple
- `--lavender` — soft lavender
- `--periwinkle` — blue-purple
- `--rose` — dusty rose
- `--teal` — sage teal
- `--gold` — antique gold

The site is intentionally a work in progress, just like the community. ♡
