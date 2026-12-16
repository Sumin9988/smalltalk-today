// 스몰토크 투데이 백엔드 서버
// 하는 일: ① 뉴스 피드 보내주기  ② 사용자별 저장 목록 보관하기
import express from 'express'
import cors from 'cors'
import { readFile } from 'node:fs/promises'
import { pool, migrate } from './db.js'

const PORT = Number(process.env.PORT ?? 8080)
const SERVER_NAME = process.env.SERVER_NAME ?? 'local' // 지금 어느 서버가 대답하는지 확인용
const SAVE_LIMIT = 50

const feed = JSON.parse(await readFile(new URL('../data/feed.json', import.meta.url), 'utf8'))

const app = express()
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') ?? '*' }))
app.use(express.json({ limit: '50kb' }))

// 모든 요청에 "어느 서버가 처리했는지" 표시를 붙여요 (이사할 때 확인용)
app.use((req, res, next) => {
  res.set('X-Server-Name', SERVER_NAME)
  next()
})

// 서버 상태 확인 (헬스 체크): 서버와 DB가 살아 있는지
app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1')
    res.json({ ok: true, server: SERVER_NAME, db: 'ok' })
  } catch {
    res.status(503).json({ ok: false, server: SERVER_NAME, db: 'down' })
  }
})

app.get('/api/feed', (req, res) => res.json(feed))

// 기기 구분값: 로그인이 없으니 브라우저마다 무작위 ID를 만들어 보내요
const deviceId = (req) => {
  const id = req.get('X-Device-Id')
  return id && /^[\w-]{8,64}$/.test(id) ? id : null
}
const needDevice = (req, res, next) => {
  req.deviceId = deviceId(req)
  if (!req.deviceId) return res.status(400).json({ error: 'X-Device-Id 헤더가 필요해요' })
  next()
}

app.get('/api/bookmarks', needDevice, async (req, res) => {
  const { rows } = await pool.query(
    'SELECT card, saved_at FROM bookmarks WHERE device_id = $1 ORDER BY saved_at DESC',
    [req.deviceId],
  )
  res.json(rows.map((r) => ({ card: r.card, savedAt: new Date(r.saved_at).getTime() })))
})

app.put('/api/bookmarks/:cardId', needDevice, async (req, res) => {
  const card = feed.cards.find((c) => c.id === req.params.cardId)
  if (!card) return res.status(404).json({ error: '없는 카드예요' })
  const { rows } = await pool.query('SELECT count(*)::int AS n FROM bookmarks WHERE device_id = $1', [req.deviceId])
  if (rows[0].n >= SAVE_LIMIT) {
    // 가장 오래된 카드를 지우고 저장 (화면의 "50개 초과" 팝업과 같은 규칙)
    await pool.query(
      `DELETE FROM bookmarks WHERE (device_id, card_id) IN (
         SELECT device_id, card_id FROM bookmarks WHERE device_id = $1 ORDER BY saved_at ASC LIMIT 1)`,
      [req.deviceId],
    )
  }
  await pool.query(
    `INSERT INTO bookmarks (device_id, card_id, card) VALUES ($1, $2, $3)
     ON CONFLICT (device_id, card_id) DO NOTHING`,
    [req.deviceId, card.id, card],
  )
  res.status(204).end()
})

app.delete('/api/bookmarks/:cardId', needDevice, async (req, res) => {
  await pool.query('DELETE FROM bookmarks WHERE device_id = $1 AND card_id = $2', [req.deviceId, req.params.cardId])
  res.status(204).end()
})

app.delete('/api/bookmarks', needDevice, async (req, res) => {
  await pool.query('DELETE FROM bookmarks WHERE device_id = $1', [req.deviceId])
  res.status(204).end()
})

// 예상 못 한 오류가 나도 서버가 죽지 않게
app.use((err, req, res, _next) => {
  console.error(err)
  res.status(500).json({ error: '서버 오류가 났어요' })
})

await migrate()
const server = app.listen(PORT, () => console.log(`[${SERVER_NAME}] 서버가 ${PORT}번 포트에서 켜졌어요`))

// 서버를 끌 때(이사 마지막 단계) 처리 중인 요청은 마무리하고 꺼지게
for (const sig of ['SIGTERM', 'SIGINT']) {
  process.on(sig, () => {
    console.log(`[${SERVER_NAME}] 종료 신호를 받았어요. 정리하고 꺼질게요.`)
    server.close(() => pool.end().then(() => process.exit(0)))
  })
}
