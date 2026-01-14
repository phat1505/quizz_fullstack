const express = require("express")
const cors = require("cors")
require("dotenv").config()
const db = require("./db")

const app = express()
app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
  res.send("🚀 Quiz backend is running")
})
const authRoutes = require("./routes/auth.routes")
app.use("/api/auth", authRoutes)

const scoreRoutes = require("./routes/score.routes")
app.use("/api/scores", scoreRoutes)

app.use("/api/rank", require("./routes/rank.routes"));

const PORT = process.env.PORT || 3001
const quizRoutes = require("./routes/quiz.routes")



app.use("/api/quizzes", quizRoutes)
app.listen(PORT, () => {
  console.log(`🚀 Backend running at http://localhost:${PORT}`)
})
