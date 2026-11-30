CREATE TABLE IF NOT EXISTS bonus_tasks (
 telegram_id TEXT NOT NULL,
 task_key TEXT NOT NULL,
 claimed_at INTEGER NOT NULL,
 PRIMARY KEY (telegram_id, task_key)
);
