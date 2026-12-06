
const { Pool } = require('pg')

// Подключение к PostgreSQL
const pool = new Pool({
  connectionString: process.env.DATABASE_URL
})

// Создание таблицы статистики
async function initDatabase() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS page_visits (
      id SERIAL PRIMARY KEY,
      visitor_id VARCHAR(100) NOT NULL,
      page_path VARCHAR(255) NOT NULL,
      visited_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `)

  console.log('База данных статистики готова')
}

module.exports = {
  pool,
  initDatabase
}
