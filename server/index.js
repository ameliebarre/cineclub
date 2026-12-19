import 'dotenv/config'
import cors from 'cors'
import express from 'express'

const PORT = process.env.PORT || 3001
const TMDB_BASE_URL = 'https://api.themoviedb.org/3'
const TMDB_ACCESS_TOKEN = process.env.TMDB_ACCESS_TOKEN

if (!TMDB_ACCESS_TOKEN) {
  throw new Error('Missing TMDB_ACCESS_TOKEN in environment (see .env.example)')
}

const app = express()
app.use(cors())

app.use('/api/tmdb', async (req, res) => {
  const path = req.originalUrl.replace('/api/tmdb', '')
  const url = `${TMDB_BASE_URL}${path}`

  try {
    const tmdbResponse = await fetch(url, {
      headers: {
        Authorization: `Bearer ${TMDB_ACCESS_TOKEN}`,
        Accept: 'application/json',
      },
    })
    const data = await tmdbResponse.json()
    res.status(tmdbResponse.status).json(data)
  } catch {
    res.status(502).json({ error: 'TMDB request failed' })
  }
})

app.listen(PORT, () => {
  console.log(`TMDB proxy listening on http://localhost:${PORT}`)
})
