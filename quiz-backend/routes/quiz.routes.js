const express = require("express")
const router = express.Router()
const db = require("../db")

/**
 * =========================
 * GET ALL QUIZZES
 * =========================
 * Convert option_a/b/c/d → options[]
 */
router.get("/", (req, res) => {
  const sql = "SELECT * FROM quizzes"

  db.query(sql, (err, rows) => {
    if (err) return res.status(500).json(err)

    const quizzes = rows.map(q => ({
      id: q.id,
      question: q.question,
      category: q.category,
      isMultipleChoice: q.is_multiple_choice === 1,
      options: q.is_multiple_choice
        ? [q.option_a, q.option_b, q.option_c, q.option_d]
        : undefined,
      correctAnswer: q.correct_answer,
      correctTextAnswer: q.correct_text_answer
    }))

    res.json(quizzes)
  })
})


/**
 * =========================
 * ADD NEW QUIZ
 * =========================
 */
router.post("/", (req, res) => {
    const {
        question,
        category,
        isMultipleChoice,
        options,
        correctAnswer,
        correctTextAnswer
    } = req.body

    const sql = `
    INSERT INTO quizzes
    (question, category, is_multiple_choice,
     option_a, option_b, option_c, option_d,
     correct_answer, correct_text_answer)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `

    const values = [
        question,
        category,
        isMultipleChoice ? 1 : 0,
        options?.[0] || null,
        options?.[1] || null,
        options?.[2] || null,
        options?.[3] || null,
        correctAnswer ?? null,
        correctTextAnswer ?? null
    ]

    db.query(sql, values, (err) => {
        if (err) {
            console.error("❌ INSERT QUIZ ERROR:", err)
            return res.status(500).json(err)
        }
        res.json({ message: "Quiz created" })
    })
})


/**
 * =========================
 * UPDATE QUIZ
 * =========================
 */
router.put("/:id", (req, res) => {
    const { id } = req.params
    const {
        question,
        category,
        isMultipleChoice,
        options,
        correctAnswer,
        correctTextAnswer
    } = req.body

    const opts = isMultipleChoice ? options || [] : []

    const sql = `
    UPDATE quizzes SET
      question = ?,
      category = ?,
      is_multiple_choice = ?,
      option_a = ?,
      option_b = ?,
      option_c = ?,
      option_d = ?,
      correct_answer = ?,
      correct_text_answer = ?
    WHERE id = ?
  `

    db.query(
        sql,
        [
            question,
            category,
            isMultipleChoice ? 1 : 0,
            opts[0] ?? null,
            opts[1] ?? null,
            opts[2] ?? null,
            opts[3] ?? null,
            correctAnswer ?? null,
            correctTextAnswer ?? null,
            id
        ],
        err => {
            if (err) {
                console.error("❌ UPDATE QUIZ ERROR:", err)
                return res.status(500).json(err)
            }

            res.json({ message: "Quiz updated" })
        }
    )
})

/**
 * =========================
 * DELETE QUIZ
 * =========================
 */
router.delete("/:id", (req, res) => {
    const { id } = req.params

    const sql = "DELETE FROM quizzes WHERE id = ?"

    db.query(sql, [id], err => {
        if (err) {
            console.error("❌ DELETE QUIZ ERROR:", err)
            return res.status(500).json(err)
        }

        res.json({ message: "Quiz deleted" })
    })
})

module.exports = router
