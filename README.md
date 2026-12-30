# MONOCHROME — Clothing Store Website

A responsive, monochrome storefront built with plain HTML, CSS and JavaScript.

## Preview locally
1. Unzip the download.
2. Open the `monochrome-website` folder.
3. Double-click `index.html` to open it in your browser.
4. For the best development experience, open the folder in Visual Studio Code and use the Live Server extension.

## Make it yours
- Edit product names, prices, image URLs and IDs in `script.js` in the `PRODUCTS` array.
- Change colours, spacing and typography in `style.css`.
- Change brand copy and page text in `index.html`.
- Replace `hello@yourbrand.com` in `script.js` with your real customer-support email.
- Product images currently load from Unsplash, so an internet connection is needed to display them.

## Publish free with GitHub Pages
1. Create or sign in to a GitHub account at https://github.com/.
2. Create a new **public** repository, for example `monochrome-store`.
3. Upload `index.html`, `style.css`, `script.js`, and optionally this README to the repository root (not inside another nested folder).
4. Open the repository's **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Choose branch `main` and folder `/ (root)`, then click **Save**.
7. Wait a minute or two. GitHub will show your live address, usually `https://YOUR-USERNAME.github.io/monochrome-store/`.

Whenever you edit and push/ upload updated files to the same repository, GitHub Pages republishes the site.

## Important before accepting real orders
This is a front-end demo, not a production ecommerce system:
- The shopping bag works in the browser and is saved in local storage on that device.
- Checkout is deliberately a demo message. No payment is collected and no order is created.
- The contact form opens the visitor's email app and uses a placeholder address. Replace it, or connect a form backend/service.
- There is no inventory, customer account, order database, shipping integration or admin panel.
- Add accurate product details, shipping/returns policies, privacy policy and terms before a commercial launch.
- Use a trusted payment provider and a secure backend or ecommerce platform for real payments. Never collect or store card details in this static site.

## Files
- `index.html` — page structure and content
- `style.css` — visual design and responsive layout
- `script.js` — product listing, shopping bag and contact interaction
