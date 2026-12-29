# Backblaze B2 setup for IAARAS2 Games

This integration is isolated on `feature/iaaras2-games-foundation`. It is not deployed.

## Cloudflare Worker configuration

Production variables:
- `B2_BUCKET=iaaras2-games`
- `B2_ENDPOINT=https://s3.eu-central-003.backblazeb2.com`

Production secrets:
- `B2_KEY_ID`: Backblaze keyID
- `B2_APPLICATION_KEY`: Backblaze applicationKey

The Backblaze application key should be restricted to bucket `iaaras2-games` and, if configured in Backblaze, the object-name prefix `iaaras2/`. Do not put credentials in Wrangler files or source control.

## Connectivity check

The Worker contains an administrator-only endpoint:
- `GET /api/admin/b2-check`
- Requires valid Telegram Mini App init data and the authenticated Telegram user must match `ADMIN_TELEGRAM_ID`.
- Performs an S3 ListObjectsV2 request limited to `iaaras2/`.
- Returns only the object count; it does not expose object names or credentials.

The endpoint is not available in production until this feature branch is deliberately deployed.

## Safety

- Bucket must remain private.
- Do not use public object URLs.
- Do not commit keys or photo binaries to Git.
- Do not deploy or apply database migrations as part of this setup step.
- A successful list check verifies credentials and bucket access, not image upload or player-level authorization. Those require separate tests before enabling the wheel.
