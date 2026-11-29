# IAARAS2 SLOTS

Telegram Mini App social-casino slots prototype.

## Included in this first version
- Casino-style responsive interface for phones.
- Standard emoji symbols on three reels. We can replace them with your photos later.
- Telegram Web App authentication checked on the server.
- Server-generated spin results and virtual coin balance in Cloudflare D1.
- Telegram Stars invoice endpoint and payment webhook for virtual coin packs.

## Cloudflare setup
1. Create a D1 database named iaaras2-slots.
2. Apply the migration: `npx wrangler d1 migrations apply iaaras2-slots --remote`.
3. Put the database ID into wrangler.toml, replacing the placeholder.
4. Add Worker secrets: `npx wrangler secret put BOT_TOKEN` and `npx wrangler secret put WEBHOOK_SECRET`.
5. Deploy: `npx wrangler deploy`.
6. Set the Telegram bot webhook to `https://YOUR-WORKER-DOMAIN/telegram/webhook` with the same webhook secret.
7. Set the bot's Mini App URL to the deployed Worker URL.

Do not send the bot token in chat or commit it to GitHub.

## Important
This is the first project foundation, not a deployed/production-ready game yet. Configure Cloudflare D1, secrets, webhook, and Telegram Mini App URL before testing. VIP, rewarded ads, image-symbol management, leaderboards, and final animations are not implemented yet.

Virtual coins are for entertainment only: no cash-out, transfer, or exchange for real money.
