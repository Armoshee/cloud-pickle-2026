# PhonePe on Vercel

This project runs its API as a Vercel Node.js Function and serves the shop pages as static assets. Payment credentials stay in Vercel environment variables. Orders are stored as private Vercel Blob objects so they persist across function invocations.

## Vercel setup

1. Connect `Armoshee/cloud-pickle-2026` to the existing Vercel project `cloud-pickle-4stb`, with the root directory set to the repository root.
2. Create and connect a **private** Vercel Blob store to this project. This supplies `BLOB_READ_WRITE_TOKEN` to the deployment.
3. Add PhonePe values from PhonePe Business Developer Settings to the Vercel Production environment: `PHONEPE_CLIENT_ID`, `PHONEPE_CLIENT_SECRET`, `PHONEPE_CLIENT_VERSION`, `PHONEPE_ENV=PRODUCTION`, `PHONEPE_WEBHOOK_USERNAME`, and `PHONEPE_WEBHOOK_PASSWORD`.
4. Set `PUBLIC_SITE_URL` to the production domain. Existing WhatsApp/Meta variables can be added if that integration is configured.
5. Redeploy Production after saving environment variables. Configure the PhonePe webhook URL as `https://<production-domain>/api/phonepe/webhook` with the matching webhook username and password.

## Important

The PhonePe secret visible in a setup screenshot should be revoked and replaced before going live. Enter the replacement directly in Vercel; never commit it or send it in chat. Keep PhonePe in sandbox mode until credentials and webhook configuration are ready.

`npm start` runs the same request handler locally. Local order data uses `orders.json`; Vercel uses private Blob storage.

