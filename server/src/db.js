// 데이터베이스(창고)와 연결하는 곳이에요.
import pg from 'pg'

export const pool = new pg.Pool({
  // 예: postgres://사용자:비밀번호@주소:5432/DB이름  (환경변수로 받아요 → 서버를 옮겨도 코드는 그대로!)
  connectionString: process.env.DATABASE_URL,
})

// 서버가 켜질 때 필요한 표(테이블)가 없으면 만들어요.
export async function migrate() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS bookmarks (
      device_id  TEXT        NOT NULL,
      card_id    TEXT        NOT NULL,
      card       JSONB       NOT NULL,
      saved_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
      PRIMARY KEY (device_id, card_id)
    )
  `)
}
