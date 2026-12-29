# Digital Dinesh landing page

Next.js (App Router), TypeScript and Tailwind CSS. One goal: get the visitor to complete the form.

## Before running ads

The settings are in `lib/site.ts`:

| Setting | Status |
|---|---|
| `web3FormsKey` | Your access key from web3forms.com |
| `whatsappNumber` | Set |
| `vimeoUrl` | Empty, so the Thank You page plays the temporary video (`public/next-steps.mp4`). Paste your Vimeo link here and it takes over |

Then connect the form:

1. Enter the email address that should receive leads at https://web3forms.com. Web3Forms emails you an access key.
2. Put the key in `web3FormsKey` and publish the site.
3. Submit a test on the live site and check that the lead reaches your inbox (look in spam too).

Until the key is set, visitors see an error with a WhatsApp button, and leads are not emailed. Do not run ads before step 3 works.

## Run it on your computer

Needs Node.js 20.9 or newer.

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000.

## Publish on Vercel

1. Put this folder in a GitHub repository.
2. In Vercel, choose **Add New > Project** and import the repository. Keep the default settings.
3. Click **Deploy**.
4. The site address is set in `app/layout.tsx`. If it changes, set the environment variable `NEXT_PUBLIC_SITE_URL` and redeploy, so shared links show the right preview.

## Where to change things

- Colors and fonts: `app/globals.css`, `app/layout.tsx`
- Copy: the matching file in `components/`
- Logo: `public/logo.png`
- Link preview image: `app/opengraph-image.png`
