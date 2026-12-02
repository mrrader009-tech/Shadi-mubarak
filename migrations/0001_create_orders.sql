PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  order_number TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  customer_name TEXT NOT NULL,
  email TEXT,
  whatsapp TEXT NOT NULL,
  country TEXT NOT NULL,
  currency TEXT NOT NULL,
  package_id TEXT NOT NULL,
  package_price INTEGER NOT NULL,
  occasion TEXT NOT NULL,
  template_id TEXT NOT NULL,
  bride_name TEXT,
  groom_name TEXT,
  event_date TEXT,
  event_time TEXT,
  venue TEXT,
  map_url TEXT,
  language TEXT NOT NULL DEFAULT 'en',
  notes TEXT,
  payment_method TEXT NOT NULL,
  payment_reference TEXT,
  payment_status TEXT NOT NULL DEFAULT 'unverified',
  order_status TEXT NOT NULL DEFAULT 'payment_review',
  admin_notes TEXT
);

CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(order_status, payment_status);
