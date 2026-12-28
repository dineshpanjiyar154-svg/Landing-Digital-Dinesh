# Digital Dinesh landing page

Next.js (App Router), TypeScript and Tailwind CSS. One goal: get the visitor to complete the form.

## Before running ads

The settings are in `lib/site.ts`:

| Setting | Status |
|---|---|
| `formSubmitId` | Set to your email address |
| `whatsappNumber` | Set |
| `vimeoUrl` | Empty, so the Thank You page plays the temporary video (`public/next-steps.mp4`). Paste your Vimeo link here and it takes over |

Then activate the form:

1. Publish the site and submit the form once. An error is expected this first time.
2. Open the activation email from FormSubmit and click the link.
3. FormSubmit gives you a random string. Put it in `formSubmitId` instead of your email, so your email isn't visible in the site's code. Publish again.
4. Submit another test and check that the lead reaches your inbox (look in spam too).

Until the form is activated, visitors see an error and leads are not delivered. Do not run ads before step 4 works.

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
4. If you use your own domain, add the environment variable `NEXT_PUBLIC_SITE_URL` (for example `https://yourdomain.com`) and redeploy, so shared links show the right preview.

## Where to change things

- Colors and fonts: `app/globals.css`, `app/layout.tsx`
- Copy: the matching file in `components/`
- Logo: `public/logo.png`
- Link preview image: `app/opengraph-image.png`
