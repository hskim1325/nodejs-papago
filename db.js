import pg from 'pg'

// Pool: 연결을 여러 개 미리 만들어 두고 재사용하는 객체
const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
})

// 테이블이 없으면 만든다 (서버 시작할 때 한 번 호출)
export async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS logs (
      id         SERIAL PRIMARY KEY,
      source     TEXT NOT NULL,
      target     TEXT NOT NULL,
      ment       TEXT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `)
  console.log('PostgreSQL connected, table ready')
}

// 데이터 저장
export async function insertLog(source, target, ment) {
  const result = await pool.query(
    'INSERT INTO logs (source, target, ment) VALUES ($1, $2, $3) RETURNING *',
    [source, target, ment]
  );
  return result.rows[0]
}

// 데이터 조회
export async function getlogs() {
  const result = await pool.query(
    'SELECT * FROM logs ORDER BY created_at DESC LIMIT 10'
  )
  return result.rows
}

// 서버 종료 시 연결 정리
export async function closeDb() {
  await pool.end()
}