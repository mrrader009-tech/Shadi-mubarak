ALTER TABLE orders ADD COLUMN invite_slug TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS idx_orders_invite_slug ON orders(invite_slug);
