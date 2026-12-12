# Judite Kvetna

Static personal site for Judite Kvetna: practical AI lectures, workshops, and consulting. It is a duplicate of the [ChatGPT Sites](https://kvetna.julijakvetna.chatgpt.site) page, kept here so it can be hosted on GitHub Pages, Vercel, Cloudflare Pages, or a custom domain.

Everything the page needs sits at the repository root: `index.html`, `styles.css`, `script.js`, the portrait, and the QR code SVGs. Local assets use relative paths (`./styles.css`, `./script.js`, and so on), so the same files work at a domain root and on a GitHub Pages project URL such as `https://julijakvetna.github.io/judite-kvetna-site/`.

There is no build step. Publish the repository root as static files.

## GitHub Pages

1. Push this repository to GitHub.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and the `/ (root)` folder, then save.

The site is served at `https://<user>.github.io/<repository>/`.

## Vercel

1. Import the repository in [Vercel](https://vercel.com).
2. Use the **Other** preset: leave the build command empty and set the output directory to the repository root.
3. Deploy, then attach a custom domain under **Project → Settings → Domains**.

## Cloudflare Pages

1. In the Cloudflare dashboard, open **Workers & Pages → Create → Pages → Connect to Git**.
2. Select this repository.
3. Leave the build command empty and set the build output directory to `/` (the repository root).
4. Deploy, then attach a custom domain under **Custom domains**.
