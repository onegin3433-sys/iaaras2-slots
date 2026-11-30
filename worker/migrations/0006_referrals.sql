CREATE TABLE IF NOT EXISTS referrals (
 referred_id TEXT PRIMARY KEY,
 referrer_id TEXT NOT NULL,
 created_at INTEGER NOT NULL,
 bonus_milestones_paid INTEGER NOT NULL DEFAULT 0,
 CHECK (referred_id <> referrer_id),
 FOREIGN KEY (referred_id) REFERENCES users(telegram_id),
 FOREIGN KEY (referrer_id) REFERENCES users(telegram_id)
);
CREATE INDEX IF NOT EXISTS idx_referrals_referrer ON referrals(referrer_id, created_at DESC);
