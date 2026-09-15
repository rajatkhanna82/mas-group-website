CREATE TABLE IF NOT EXISTS enquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  submitted_at TEXT NOT NULL,
  product_slug TEXT NOT NULL,
  product_name TEXT NOT NULL,
  company_name TEXT,
  contact_person_name TEXT,
  email TEXT,
  office_phone TEXT,
  mobile_phone TEXT,
  country TEXT,
  address TEXT,
  installation_location TEXT,
  required_month TEXT,
  required_year TEXT,
  nearest_sea_port TEXT,
  answers_json TEXT NOT NULL,
  product_mix_json TEXT NOT NULL,
  source_url TEXT,
  email_sent INTEGER NOT NULL DEFAULT 0,
  sheet_logged INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_enquiries_product_slug ON enquiries(product_slug);
CREATE INDEX IF NOT EXISTS idx_enquiries_submitted_at ON enquiries(submitted_at);
