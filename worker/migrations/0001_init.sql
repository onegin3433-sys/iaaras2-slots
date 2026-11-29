CREATE TABLE IF NOT EXISTS users (
  telegram_id TEXT PRIMARY KEY,
  username TEXT,
  first_name TEXT,
  coins INTEGER NOT NULL DEFAULT 1000,
  vip_until INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS spins (
  id TEXT PRIMARY KEY,
  telegram_id TEXT NOT NULL,
  bet INTEGER NOT NULL,
  symbols TEXT NOT NULL,
  payout INTEGER NOT NULL,
  created_at INTEGER NOT NULL,
  FOREIGN KEY (telegram_id) REFERENCES users(telegram_id)
);
CREATE TABLE IF NOT EXISTS payments (
  telegram_payment_charge_id TEXT PRIMARY KEY,
  telegram_id TEXT NOT NULL,
  product_code TEXT NOT NULL,
  stars INTEGER NOT NULL,
  coins INTEGER NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_spins_user_created ON spins(telegram_id, created_at DESC);
