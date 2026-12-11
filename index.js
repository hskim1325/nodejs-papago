import 'dotenv/config'
import express from 'express'
import { initDb, insertLog, getlogs, closeDb } from './db.js'
import { auth } from './auth.js'


const app = express()
app.use(express.json())

const PAPAGO_URL = 'https://papago.apigw.ntruss.com/nmt/v1/translation'
const NCP_CLIENT_ID = process.env.NCP_CLIENT_ID
const NCP_CLIENT_SECRET = process.env.NCP_CLIENT_SECRET
const PORT = process.env.PORT || 3000

// POST /translate  { "text": "안녕하세요", "source": "ko", "target": "en" }
app.post('/api', auth, async (req, res) => {
  const { text, source = 'ko', target = 'en' } = req.body
  if (!text) return res.status(400).json({ error: 'text is required' })

  console.log(`Translating from ${source} to ${target}: ${text}`)
  try {
    const response = await fetch(PAPAGO_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-NCP-APIGW-API-KEY-ID': NCP_CLIENT_ID,
        'X-NCP-APIGW-API-KEY': NCP_CLIENT_SECRET,
      },
      body: JSON.stringify({ source, target, text }),
    })

    const data = await response.json()
    if (!response.ok) return res.status(response.status).json(data)

    await insertLog(source, target, text)

    res.json({ translatedText: data.message.result.translatedText })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})



app.get('/api/logs', auth, async (req, res) => {
    try {
        const logs = await getlogs()
        res.json(logs)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})


await initDb()

app.listen(PORT, () => console.log(`START SERVER RUNNING ON PORT: ${PORT}`))


process.on('SIGINT', async () => {
  console.log('SIGINT received, closing database connection...')
  await closeDb()
  process.exit(0)
})