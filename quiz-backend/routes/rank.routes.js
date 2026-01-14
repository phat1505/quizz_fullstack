const express = require("express")
const router = express.Router()
const db = require("../db")

// ================= GLOBAL USER RANK =================
router.get("/global", (req, res) => {
  const sql = `
    SELECT
      u.username,
      SUM(s.score) AS total_score,
      SUM(s.total_questions) AS total_questions
    FROM scores s
    JOIN users u ON u.id = s.user_id
    GROUP BY s.user_id
    ORDER BY total_score DESC
    LIMIT 5
  `

  db.query(sql, (err, rows) => {
    if (err) {
      console.error("GLOBAL RANK ERROR:", err)
      return res.status(500).json(err)
    }
    res.json(rows)
  })
})

// ================= POPULAR CATEGORIES =================
router.get("/categories/popular", (req, res) => {
  const sql = `
    SELECT 
      category,
      COUNT(DISTINCT user_id) AS total_users
    FROM scores
    GROUP BY category
    ORDER BY total_users DESC
    LIMIT 5
  `

  db.query(sql, (err, rows) => {
    if (err) {
      console.error("CATEGORY RANK ERROR:", err)
      return res.status(500).json(err)
    }
    res.json(rows)
  })
})

// ================= CATEGORY USER RANK =================
router.get("/category/:category", (req, res) => {
  const { category } = req.params

  const sql = `
    SELECT 
      u.username,
      s.score,
      s.total_questions
    FROM scores s
    JOIN users u ON u.id = s.user_id
    WHERE s.category = ?
    ORDER BY s.score DESC
    LIMIT 5
  `

  db.query(sql, [category], (err, rows) => {
    if (err) {
      console.error("CATEGORY USER RANK ERROR:", err)
      return res.status(500).json(err)
    }
    res.json(rows)
  })
})

module.exports = router
