CREATE TABLE IF NOT EXISTS pending_referrals (
 referred_id TEXT PRIMARY KEY,
 referrer_id TEXT NOT NULL,
 created_at INTEGER NOT NULL,
 FOREIGN KEY (referrer_id) REFERENCES users(telegram_id)
);
CREATE INDEX IF NOT EXISTS idx_pending_referrals_created ON pending_referrals(created_at);
