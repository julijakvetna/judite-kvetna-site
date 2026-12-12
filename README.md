# Judite Kvetna

Static personal site for Judite Kvetna: practical AI lectures, workshops, and consulting. It is a duplicate of the [ChatGPT Sites](https://kvetna.julijakvetna.chatgpt.site) page, published at [https://bykvetna.com/](https://bykvetna.com/).

Everything the page needs sits at the repository root: `index.html`, `styles.css`, `script.js`, the portrait, the QR code SVGs, `robots.txt`, and `sitemap.xml`. Local assets use relative paths (`./styles.css`, `./script.js`, and so on), so the same files work at [https://bykvetna.com/](https://bykvetna.com/) and on a GitHub Pages project URL such as `https://julijakvetna.github.io/judite-kvetna-site/`.

There is no build step. Publish the repository root as static files.

## GitHub Pages

1. Push this repository to GitHub.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and the `/ (root)` folder, then save.

The site is served at `https://<user>.github.io/<repository>/`. To use the production domain, set the custom domain to `bykvetna.com` ([https://bykvetna.com/](https://bykvetna.com/)).

## Vercel

1. Import the repository in [Vercel](https://vercel.com).
2. Use the **Other** preset: leave the build command empty and set the output directory to the repository root.
3. Deploy, then attach `bykvetna.com` under **Project → Settings → Domains**. The production site is [https://bykvetna.com/](https://bykvetna.com/).

## Cloudflare Pages

1. In the Cloudflare dashboard, open **Workers & Pages → Create → Pages → Connect to Git**.
2. Select this repository.
3. Leave the build command empty and set the build output directory to `/` (the repository root).
4. Deploy, then attach `bykvetna.com` under **Custom domains**. The production site is [https://bykvetna.com/](https://bykvetna.com/).
