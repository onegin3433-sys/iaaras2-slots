CREATE TABLE IF NOT EXISTS wheel_photo_collection (
 telegram_id TEXT NOT NULL,
 photo_id INTEGER NOT NULL CHECK(photo_id BETWEEN 1 AND 9),
 quantity INTEGER NOT NULL DEFAULT 0 CHECK(quantity >= 0),
 updated_at INTEGER NOT NULL,
 PRIMARY KEY (telegram_id, photo_id)
);
INSERT INTO wheel_photo_collection(telegram_id,photo_id,quantity,updated_at)
SELECT telegram_id,photo_id,quantity,CAST(strftime('%s','now') AS INTEGER)
FROM wheel_photo_album
WHERE quantity>0
ON CONFLICT(telegram_id,photo_id) DO UPDATE SET quantity=excluded.quantity,updated_at=excluded.updated_at;
