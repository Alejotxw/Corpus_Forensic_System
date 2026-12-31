const express = require('express')
const cors = require('cors')
require('dotenv').config()

const app = express()
const PORT = process.env.PORT || 4000

app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())

app.get('/api/salud', (req, res) => {
  res.json({ ok: true, mensaje: 'Backend funcionando' })
})

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`)
})