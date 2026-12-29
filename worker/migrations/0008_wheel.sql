CREATE TABLE IF NOT EXISTS wheel_spins (
 request_id TEXT PRIMARY KEY,
 telegram_id TEXT NOT NULL,
 prize_key TEXT NOT NULL,
 prize_type TEXT NOT NULL,
 prize_value INTEGER NOT NULL,
 prize_label TEXT NOT NULL,
 created_at INTEGER NOT NULL,
 FOREIGN KEY (telegram_id) REFERENCES users(telegram_id)
);
CREATE INDEX IF NOT EXISTS idx_wheel_spins_user_created ON wheel_spins(telegram_id, created_at DESC);
CREATE TABLE IF NOT EXISTS wheel_photo_album (
 telegram_id TEXT NOT NULL,
 photo_id INTEGER NOT NULL CHECK(photo_id BETWEEN 1 AND 7),
 quantity INTEGER NOT NULL DEFAULT 1,
 first_won_at INTEGER NOT NULL,
 last_won_at INTEGER NOT NULL,
 PRIMARY KEY (telegram_id, photo_id),
 FOREIGN KEY (telegram_id) REFERENCES users(telegram_id)
);