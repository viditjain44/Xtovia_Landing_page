# Xtovia trial kit cashback page

The page customers land on when they scan the QR code in the trial kit. It shows the ₹494 cashback, then opens the full-size kit page in the same tab after 5 seconds, or straight away when the button is tapped.

## Change the details

Everything editable is in `src/config.js`:

- `REDIRECT_URL`: where customers go (default: the full-size Hair Revival System page)
- `REDIRECT_SECONDS`: the countdown (set to `0` to turn off the automatic redirect)
- `VALIDITY_DATE` and `TERMS_URL`: the terms line. Fill these in before going live.

## Run it on your computer

Needs Node.js 18 or newer.

```bash
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173).

## Deploy on Vercel

**Option A: from GitHub (recommended)**

1. Push this folder to a new GitHub repository.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Vercel detects Vite by itself (build command `npm run build`, output folder `dist`). Click **Deploy**.

**Option B: from your computer**

```bash
npm install -g vercel
vercel        # first time: answer the setup questions
vercel --prod # publish the live version
```

## Connect it to the QR code

After deploying, add a custom domain in Vercel (for example `offer.xtovia.com`) under **Project → Settings → Domains**, and point the QR code at it. Using your own subdomain keeps the address on xtovia.com, so the move to the product page feels like one site.

To change the destination without redeploying code, you can also set the environment variable `VITE_REDIRECT_URL` in **Project → Settings → Environment Variables**, then redeploy.
