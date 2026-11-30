# Dinesh Kirana Store – QR Ordering Website

Customers scan a QR code → browse → add to cart → a ready WhatsApp message opens → they press **Send**.
Built with React + Vite + Tailwind CSS + Lucide icons. Supabase (free) is optional but needed so *all* customers see the products you edit.

## Folder structure

```
dinesh-kirana-store/
├─ index.html
├─ package.json, vite.config.js, tailwind.config.js, postcss.config.js
├─ .env.example              ← copy to .env and add Supabase keys
├─ supabase/schema.sql       ← run once in Supabase
├─ public/                   ← manifest, service worker, app icons (PWA)
└─ src/
   ├─ config.js              ← ✏️ store name, WhatsApp number, address, hours
   ├─ App.jsx, main.jsx, index.css
   ├─ data/categories.js     ← the 10 categories
   ├─ data/seed.js           ← demo products
   ├─ lib/store.js           ← load/save products (Supabase or phone storage)
   ├─ lib/whatsapp.js        ← order message + wa.me link
   ├─ lib/utils.js, supabase.js
   ├─ hooks/useCart.js       ← cart (saved on refresh)
   ├─ components/            ← Header, Hero, CategoryBar, ProductCard, CartDrawer, CheckoutModal, ...
   └─ pages/ Shop.jsx · Admin.jsx · QrPage.jsx
```

## 1. Setup from zero (on a computer)

1. Install **Node.js (LTS)** from https://nodejs.org
2. Unzip this folder, open a terminal inside it.
3. Run:
   ```
   npm install
   npm run dev
   ```
4. Open the address shown (http://localhost:5173). To test on your phone, use the "Network" address shown, with the phone on the same Wi-Fi.

Without Supabase the site runs in **demo mode**: products are saved only in that browser.

## 2. Products and prices

- Only the two prices you gave (Sugar ₹45/kg, Somnath Dal ₹120/kg) are filled in. **All other demo prices are empty.**
  Products with no price show "भाव जल्द बताया जाएगा" and cannot be added to the cart until you set the real price.
- Open `/#/admin` (or the "Owner login" link at the bottom of the site).
  - **नया सामान जोड़ें**: name (Hindi/English), category, price, offer price, unit, photo, popular, offer, available.
  - **बदलें**: edit anything. **हटाएं**: delete. **उपलब्ध/नहीं है**: one-tap stock toggle.
- Photos are shrunk on the phone before upload, so the site stays fast.

## 3. Connect Supabase (free)

1. Go to https://supabase.com → sign up → **New project** (choose a region near India, e.g. Mumbai).
2. **SQL Editor → New query** → paste everything from `supabase/schema.sql` → **Run**.
3. **Authentication → Providers → Email**: turn **OFF "Allow new users to sign up"** (important – otherwise strangers could register and edit your products).
4. **Authentication → Users → Add user → Create new user**: enter *your* email + a strong password (tick auto-confirm). This is your admin login.
5. **Project Settings → API**: copy **Project URL** and the **anon public** key.
6. Copy `.env.example` to `.env` and paste them:
   ```
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJ...
   ```
7. Restart `npm run dev`, open `/#/admin`, log in, and tap **डेमो सामान डालें** (or add your own products).

Customers can only *read* products; only the logged-in admin can change them (enforced by the SQL policies).

## 4. Deploy for free (Netlify – easiest)

1. Run `npm run build` → this creates a `dist` folder.
2. Go to https://app.netlify.com/drop and drag the **dist** folder in. Your site is live with a link like `https://something.netlify.app` (you can rename it in Site settings).
3. Supabase keys: because they are baked in at build time, make sure `.env` is filled **before** `npm run build`.
   (Alternative: put the project on GitHub and connect it to Netlify / Vercel / Cloudflare Pages, adding the two `VITE_...` values as environment variables, build command `npm run build`, publish folder `dist`.)

Final website URL = the link Netlify shows (e.g. `https://dinesh-kirana.netlify.app`).

## 5. Real QR code and printing

1. Open your **live** site address followed by `/#/qr`, e.g. `https://dinesh-kirana.netlify.app/#/qr`
   (also reachable from the QR icon in Admin).
2. The QR is made from that live address. If you are on localhost, the page shows a warning and blocks download/print, so you never print a fake QR.
3. **PNG डाउनलोड** saves the QR image; **पोस्टर प्रिंट** prints the A4 poster (choose "Save as PDF" to get a file).
4. **Test**: scan the printed/on-screen QR with a different phone before printing many copies.
5. Print on A4 (colour is nicest; a laminated copy lasts longer). Stick it at the counter and on the shop door at eye level, in good light, with no glare.

## 6. How ordering works

"Place Order on WhatsApp" opens `https://wa.me/919621301075?text=<encoded message>` with the order pre-filled. The customer must press **Send** in WhatsApp. The site never says the order is done: it tells the customer the order is *not* sent until they press Send, and only clears the cart if they say they sent it.

## 7. Change store details

Edit `src/config.js` (address, opening hours, name). Categories: `src/data/categories.js`.

## Install as an app (PWA)

After the site is live over HTTPS, open it in Chrome on Android → menu → **Install app / Add to Home screen**.
