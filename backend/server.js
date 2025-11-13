// =======================
// BACKEND: server.js
// =======================
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Connect to MySQL
const db = mysql.createConnection({
  host: "127.0.0.1",
  user: "root",        // change to your username
  password: "m.1823Sa",  // change to your password
  database: "reactdb"
});

// ✅ Check connection
db.connect((err) => {
  if (err) {
    console.log("❌ Database connection failed:", err);
  } else {
    console.log("✅ Connected to MySQL Database");
  }
});

// ✅ Get all sales
app.get("/api/sales", (req, res) => {
  db.query("SELECT * FROM sales", (err, result) => {
    if (err) res.status(500).send(err);
    else res.json(result);
  });
});

// ✅ Add a new sale
app.post("/api/sales", (req, res) => {
  const { product_name, quantity, price, sale_date } = req.body;
  const sql =
    "INSERT INTO sales (product_name, quantity, price, sale_date) VALUES (?, ?, ?, ?)";
  db.query(sql, [product_name, quantity, price, sale_date], (err) => {
    if (err) res.status(500).send(err);
    else res.send({ message: "✅ Sale added successfully!" });
  });
});

// ✅ Delete a sale
app.delete("/api/sales/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM sales WHERE id = ?", [id], (err) => {
    if (err) res.status(500).send(err);
    else res.send({ message: "🗑️ Sale deleted successfully!" });
  });
});

// ✅ Start Server
app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));
