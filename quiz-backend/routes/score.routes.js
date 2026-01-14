const express = require("express")
const router = express.Router()
const db = require("../db")

router.post("/", (req, res) => {
  const { userId, score, total, category } = req.body

  if (!userId || score == null || total == null || !category) {
    return res.status(400).json({ message: "Missing fields" })
  }
  const checkSql = `
  SELECT score
  FROM scores
  WHERE user_id = ? AND category = ?`

  db.query(checkSql, [userId, category], (err, rows) => {
    if (err) {
      console.error("CHECK SCORE ERROR:", err)
      return res.status(500).json(err)
    }

    if (rows.length === 0) {
      const insertSql = `
      INSERT INTO scores (user_id, score, total_questions, category)
      VALUES (?, ?, ?, ?)
      `
      db.query(insertSql, [userId, score, total, category], err => {
        if (err) {
          console.error("INSERT SCORE ERROR:", err)
          return res.status(500).json(err)
        }
        return res.json({ message: " Score saved" })
      })
    }
    else {
      const oldScore = rows[0].score

      if (score > oldScore) {
        const updateSql = `
        UPDATE score
        SET score = ?, toltal_questions = ?
        WHERE user_id = ? AND category = ?`

        db.query(updateSql, [score, total, userId, category], err => {
          if (err) {
            console.error("UPDATE SCORE ERROR:", err)
            return res.status(500).json(err)
          }
          return res.json({ message: "Score Updated" })
        })
      } else {
        return res.json({message: "Score not changed"})
      }
    }
  })
})

router.get("/:userId", (req, res) => {
  const sql = `
    SELECT * FROM scores
    WHERE user_id = ?
    ORDER BY created_at DESC
  `

  db.query(sql, [req.params.userId], (err, results) => {
    if (err) return res.status(500).json(err)
    res.json(results)
  })
})

module.exports = router
