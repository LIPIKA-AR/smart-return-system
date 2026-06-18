const express = require("express");
const cors = require("cors");
const Database = require("better-sqlite3");
const path = require("path");

const app = express();
const PORT = 5000;

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ─── Database Setup ───────────────────────────────────────────────────────────
const db = new Database(path.join(__dirname, "database.db"));

db.exec(`
  CREATE TABLE IF NOT EXISTS returns (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_name TEXT NOT NULL,
    order_id      TEXT NOT NULL UNIQUE,
    product_name  TEXT NOT NULL,
    purchase_date TEXT NOT NULL,
    return_reason TEXT NOT NULL,
    item_condition TEXT NOT NULL,
    score         INTEGER NOT NULL,
    status        TEXT NOT NULL,
    created_at    TEXT NOT NULL DEFAULT (datetime('now'))
  )
`);

// ─── Scoring Logic ────────────────────────────────────────────────────────────
function calculateScore(purchaseDate, itemCondition) {
  let score = 0;

  const purchase = new Date(purchaseDate);
  const today = new Date();
  const diffDays = Math.floor((today - purchase) / (1000 * 60 * 60 * 24));

  if (diffDays <= 30) score += 50;

  if (itemCondition === "New") score += 50;
  else if (itemCondition === "Good") score += 30;
  else if (itemCondition === "Damaged") score -= 20;

  return score;
}

// ─── Validation ───────────────────────────────────────────────────────────────
function validateReturn(body) {
  const errors = [];
  const { customer_name, order_id, product_name, purchase_date, return_reason, item_condition } = body;

  if (!customer_name || customer_name.trim() === "") errors.push("Customer name is required.");
  if (!order_id || order_id.trim() === "") errors.push("Order ID is required.");
  if (!product_name || product_name.trim() === "") errors.push("Product name is required.");
  
  if (!purchase_date) {
    errors.push("Purchase date is required.");
  } else {
    const pd = new Date(purchase_date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (pd > today) {
      errors.push("Purchase date cannot be a future date.");
    } else {
      const diffDays = Math.floor((today - pd) / (1000 * 60 * 60 * 24));
      if (diffDays > 30) {
        errors.push("Return requests are valid only within 30 days of purchase.");
      }
    }
  }

  if (!return_reason || return_reason.trim().length < 10)
    errors.push("Return reason must be at least 10 characters.");
  if (!item_condition || !["New", "Good", "Damaged"].includes(item_condition))
    errors.push("Item condition must be New, Good, or Damaged.");

  return errors;
}

// ─── Routes ───────────────────────────────────────────────────────────────────

// POST /returns — Submit a new return
app.post("/returns", (req, res) => {
  try {
    const errors = validateReturn(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, errors });
    }

    const { customer_name, order_id, product_name, purchase_date, return_reason, item_condition } = req.body;

    // Check unique order_id
    const existing = db.prepare("SELECT id FROM returns WHERE order_id = ?").get(order_id.trim());
    if (existing) {
      return res.status(409).json({ success: false, errors: ["Order ID already exists. Each return must have a unique Order ID."] });
    }

    const score = calculateScore(purchase_date, item_condition);
    const status = score >= 80 ? "Approved" : "Rejected";

    const stmt = db.prepare(`
      INSERT INTO returns (customer_name, order_id, product_name, purchase_date, return_reason, item_condition, score, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const result = stmt.run(
      customer_name.trim(),
      order_id.trim(),
      product_name.trim(),
      purchase_date,
      return_reason.trim(),
      item_condition,
      score,
      status
    );

    const newReturn = db.prepare("SELECT * FROM returns WHERE id = ?").get(result.lastInsertRowid);

    res.status(201).json({ success: true, data: newReturn, message: `Return request ${status}.` });
  } catch (err) {
    console.error("API error in POST /returns:", err);
    res.status(500).json({ success: false, errors: ["Internal server error. Please try again later."] });
  }
});

// GET /returns — Fetch all returns (optional search by order_id)
app.get("/returns", (req, res) => {
  try {
    const { search } = req.query;
    let rows;

    if (search && search.trim() !== "") {
      rows = db.prepare("SELECT * FROM returns WHERE order_id LIKE ? ORDER BY id DESC").all(`%${search.trim()}%`);
    } else {
      rows = db.prepare("SELECT * FROM returns ORDER BY id DESC").all();
    }

    res.json({ success: true, data: rows });
  } catch (err) {
    console.error("API error in GET /returns:", err);
    res.status(500).json({ success: false, message: "Internal server error. Please try again later." });
  }
});

// GET /returns/:id — Fetch a single return by ID
app.get("/returns/:id", (req, res) => {
  try {
    const row = db.prepare("SELECT * FROM returns WHERE id = ?").get(req.params.id);
    if (!row) {
      return res.status(404).json({ success: false, message: "Return not found." });
    }
    res.json({ success: true, data: row });
  } catch (err) {
    console.error("API error in GET /returns/:id:", err);
    res.status(500).json({ success: false, message: "Internal server error. Please try again later." });
  }
});

// ─── Start Server ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Smart Return API running at http://localhost:${PORT}`);
});