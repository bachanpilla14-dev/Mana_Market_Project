const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");
const bcrypt = require("bcrypt");
require("dotenv").config();

const app = express();

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

const pool = new Pool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 5432),
  database: process.env.DB_NAME || "manamarket",
  user: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD,
});

app.get("/", (req, res) => {
  res.json({ message: "ManaMarket backend is running!" });
});

app.post("/api/register", async (req, res) => {
  try {
    const {
      full_name,
      email,
      mobile,
      password,
      role,
      address,
      village_name,
      product_category,
    } = req.body;

    if (
      !full_name?.trim() ||
      !email?.trim() ||
      !mobile?.trim() ||
      !password ||
      !address?.trim() ||
      !["customer", "seller"].includes(role)
    ) {
      return res.status(400).json({
        message: "Please provide all required details.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must contain at least 8 characters.",
      });
    }

    const password_hash = await bcrypt.hash(password, 12);

    const result = await pool.query(
      `INSERT INTO users
       (full_name, email, mobile, password_hash, role,
        address, village_name, product_category)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING id, full_name, email, role`,
      [
        full_name.trim(),
        email.trim().toLowerCase(),
        mobile.trim(),
        password_hash,
        role,
        address.trim(),
        village_name || null,
        product_category || null,
      ]
    );

    res.status(201).json({
      message: "Registration successful!",
      user: result.rows[0],
    });
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({
        message: "Email or mobile number is already registered.",
      });
    }

    console.error("Registration error:", error.message);
    res.status(500).json({
      message: "Registration failed. Please try again.",
    });
  }
});

const PORT = process.env.PORT || 5000;

pool.query("SELECT NOW()")
  .then(() => {
    console.log("PostgreSQL connected successfully!");
    app.listen(PORT, () => {
      console.log(`ManaMarket backend running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("PostgreSQL connection failed:", error.message);
  });