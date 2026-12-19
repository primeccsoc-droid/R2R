-- ============================================================
-- R2R — Cloudflare D1 Database Schema
-- Truth-Only SaaS Intelligence Platform
-- ============================================================

-- 1. Core SaaS Truth Data (Ask Truth / Stack)
CREATE TABLE IF NOT EXISTS saas_data (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT UNIQUE NOT NULL,
  business_model TEXT NOT NULL,
  frontend TEXT,
  backend TEXT,
  database TEXT,
  infra TEXT,
  payment TEXT,
  workflow TEXT,
  source TEXT NOT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- 2. IT ServiceDesk (Incidents / Tickets)
CREATE TABLE IF NOT EXISTS tickets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ticket_ref TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  priority TEXT DEFAULT 'Medium',
  status TEXT DEFAULT 'Open',
  sla_due TEXT,
  ai_suggestion TEXT,
  approval_status TEXT DEFAULT 'Not Required', -- Not Required | Pending | Approved | Rejected
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- 3. SupportHub (Customer Tickets)
CREATE TABLE IF NOT EXISTS support_tickets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ticket_ref TEXT UNIQUE NOT NULL,
  customer TEXT,
  subject TEXT NOT NULL,
  channel TEXT,                -- Email | Chat | WhatsApp | Web
  status TEXT DEFAULT 'Open',  -- Open | AI Draft | Pending Approval | Resolved
  priority TEXT DEFAULT 'Medium',
  ai_draft TEXT,
  approval_status TEXT DEFAULT 'Not Required',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- 4. SalesFlow (Leads)
CREATE TABLE IF NOT EXISTS leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lead_ref TEXT UNIQUE NOT NULL,
  company TEXT,
  contact TEXT,
  stage TEXT DEFAULT 'New',
  value TEXT,
  ai_score INTEGER DEFAULT 0,
  ai_action TEXT,
  approval_needed INTEGER DEFAULT 0,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- 5. Campaigns (Marketing Automation)
CREATE TABLE IF NOT EXISTS campaigns (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  campaign_ref TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  channel TEXT,                -- Email | WhatsApp | In-App
  audience TEXT,
  status TEXT DEFAULT 'Draft', -- Draft | AI Ready | Pending Approval | Live
  ai_copy TEXT,
  approval_needed INTEGER DEFAULT 0,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- 6. Approvals (The 10% Human-in-the-loop Queue)
CREATE TABLE IF NOT EXISTS approvals (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product TEXT NOT NULL,       -- ServiceDesk | SupportHub | SalesFlow | Campaigns
  action TEXT NOT NULL,
  ai_confidence TEXT,
  status TEXT DEFAULT 'Pending', -- Pending | Approved | Rejected
  decided_by TEXT,
  decided_at TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- 7. Private Projects (Dashboard, 5 slots per user)
CREATE TABLE IF NOT EXISTS projects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_email TEXT,
  project_name TEXT NOT NULL,
  domain TEXT,
  status TEXT DEFAULT 'Draft',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- 8. Chat History (Ask)
CREATE TABLE IF NOT EXISTS chat_history (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_email TEXT,
  question TEXT NOT NULL,
  answer TEXT,
  source TEXT,
  confidence TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- 9. Payments (Razorpay/Stripe placeholder)
CREATE TABLE IF NOT EXISTS payments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_email TEXT,
  plan TEXT,
  provider TEXT,               -- Razorpay | Stripe
  provider_order_id TEXT,
  amount INTEGER,
  status TEXT DEFAULT 'created',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- 10. Audit Logs (Security & Compliance)
CREATE TABLE IF NOT EXISTS audit_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  actor TEXT,                  -- user/system
  action TEXT NOT NULL,
  entity TEXT,                 -- e.g., approvals/12
  metadata TEXT,               -- JSON string
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- 11. Users (optional, for future auth)
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  role TEXT DEFAULT 'member',  -- owner | admin | member
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_saas_name ON saas_data(name);
CREATE INDEX IF NOT EXISTS idx_tickets_status ON tickets(status);
CREATE INDEX IF NOT EXISTS idx_support_status ON support_tickets(status);
CREATE INDEX IF NOT EXISTS idx_leads_stage ON leads(stage);
CREATE INDEX IF NOT EXISTS idx_campaigns_status ON campaigns(status);
CREATE INDEX IF NOT EXISTS idx_approvals_status ON approvals(status);
CREATE INDEX IF NOT EXISTS idx_chat_user ON chat_history(user_email);
CREATE INDEX IF NOT EXISTS idx_audit_created ON audit_logs(created_at);
