
const express = require('express')
const cors = require('cors')
const fs = require('fs')
const path = require('path')

const { pool, initDatabase } = require('./db')

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

// Главная страница сервера
app.get('/', (req, res) => {
  res.send('Сервер магазина МегаВатт работает!')
})

// Проверка API
app.get('/api/status', (req, res) => {
  res.json({
    message: 'API магазина МегаВатт работает',
    status: 'success'
  })
})

// Получение товаров
app.get('/api/products', (req, res) => {
  const filePath = path.join(__dirname, '../public/data/products.json')

  fs.readFile(filePath, 'utf8', (error, data) => {
    if (error) {
      console.error('Ошибка загрузки товаров:', error)

      return res.status(500).json({
        message: 'Не удалось загрузить товары'
      })
    }

    try {
      res.json(JSON.parse(data))
    } catch {
      res.status(500).json({
        message: 'Ошибка чтения данных о товарах'
      })
    }
  })
})

// Сохранение нового заказа
app.post('/api/orders', async (req, res) => {
  const dataFolder = path.join(__dirname, 'data')
  const filePath = path.join(dataFolder, 'orders.json')

  try {
    const orderData = req.body

    if (!orderData || Object.keys(orderData).length === 0) {
      return res.status(400).json({
        message: 'Данные заказа не переданы'
      })
    }

    await fs.promises.mkdir(dataFolder, { recursive: true })

    let orders = []

    try {
      const fileData = await fs.promises.readFile(filePath, 'utf8')
      orders = JSON.parse(fileData)
    } catch (error) {
      if (error.code !== 'ENOENT') {
        throw error
      }
    }

    const newOrder = {
      ...orderData,
      id: Date.now(),
      date: new Date().toLocaleDateString('ru-BY')
    }

    orders.push(newOrder)

    await fs.promises.writeFile(
      filePath,
      JSON.stringify(orders, null, 2),
      'utf8'
    )

    res.status(201).json(newOrder)
  } catch (error) {
    console.error('Ошибка сохранения заказа:', error)

    res.status(500).json({
      message: 'Не удалось сохранить заказ'
    })
  }
})

// Учёт посещения страницы
app.post('/api/analytics/visit', async (req, res) => {
  if (!process.env.DATABASE_URL) {
    return res.status(503).json({
      message: 'База данных статистики недоступна'
    })
  }

  try {
    const { visitorId, pagePath } = req.body

    if (
      typeof visitorId !== 'string' ||
      visitorId.length === 0 ||
      visitorId.length > 100 ||
      typeof pagePath !== 'string' ||
      pagePath.length === 0 ||
      pagePath.length > 255
    ) {
      return res.status(400).json({
        message: 'Некорректные данные посещения'
      })
    }

    await pool.query(
      `INSERT INTO page_visits (visitor_id, page_path)
       VALUES ($1, $2)`,
      [visitorId, pagePath]
    )

    res.status(201).json({
      message: 'Посещение записано'
    })
  } catch (error) {
    console.error('Ошибка записи посещения:', error)

    res.status(500).json({
      message: 'Не удалось записать посещение'
    })
  }
})

// Получение статистики посещений
app.get('/api/analytics/stats', async (req, res) => {
  if (!process.env.DATABASE_URL) {
    return res.status(503).json({
      message: 'База данных статистики недоступна'
    })
  }

  try {
    const result = await pool.query(`
      SELECT
        COUNT(*) AS page_views,
        COUNT(DISTINCT visitor_id) AS unique_visitors
      FROM page_visits
    `)

    res.json({
      pageViews: Number(result.rows[0].page_views),
      uniqueVisitors: Number(result.rows[0].unique_visitors)
    })
  } catch (error) {
    console.error('Ошибка получения статистики:', error)

    res.status(500).json({
      message: 'Не удалось получить статистику'
    })
  }
})

// Запуск сервера
async function startServer() {
  if (process.env.DATABASE_URL) {
    await initDatabase()
  } else {
    console.log('DATABASE_URL не задана — статистика отключена')
  }

  app.listen(PORT, () => {
    console.log(`Сервер запущен на порту ${PORT}`)
  })
}

startServer().catch((error) => {
  console.error('Ошибка запуска сервера:', error)
  process.exit(1)
})
