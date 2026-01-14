const express = require("express")
const router = express.Router()
const db = require("../db")

// routes/auth.routes.js
router.get("/", (req, res) => {
  const sql = "SELECT id, username, password, role FROM users"
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err)
    res.json(results)
  })
})

router.post("/register", (req, res) => {
    const { username, password } = req.body

    const sql = `
        INSERT INTO users (username, password, role)
        VALUES (?, ?, 'user')
    `

    db.query(sql, [username, password], (err, results) => {
        if (err) return res.status(500).json(err)

        res.json({
            message: "Register success",
            userId: results.insertId
        })
    })
})

module.exports = router
