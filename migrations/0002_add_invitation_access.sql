ALTER TABLE orders ADD COLUMN invite_token TEXT;
ALTER TABLE orders ADD COLUMN entrance_mode TEXT NOT NULL DEFAULT 'curtain';
ALTER TABLE orders ADD COLUMN invite_message TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS idx_orders_invite_token ON orders(invite_token);
