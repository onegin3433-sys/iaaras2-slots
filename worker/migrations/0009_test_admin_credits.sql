CREATE TABLE IF NOT EXISTS test_admin_credits (
 telegram_id TEXT NOT NULL,
 grant_key TEXT NOT NULL,
 amount INTEGER NOT NULL,
 created_at INTEGER NOT NULL,
 PRIMARY KEY (telegram_id, grant_key)
);
