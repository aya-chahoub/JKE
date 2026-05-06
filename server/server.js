require('dotenv').config()
const express = require('express')
const app = express()
const port = process.env.PORT || 3000
const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173'

app.use(express.json())

// Allow client-side requests from the configured client origin
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', clientUrl)
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept')
  if (req.method === 'OPTIONS') {
    return res.sendStatus(204)
  }
  next()
})

app.get('/api/message', (req, res) => {
  res.json({ message: 'Hello from server!' })
})

app.post('/api/echo', (req, res) => {
  const text = req.body.text || 'no text received'
  res.json({ message: `Server echo: ${text}` })
})

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`)
})
