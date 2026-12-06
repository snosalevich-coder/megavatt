
const express = require('express')
const cors = require('cors')
const fs = require('fs')
const path = require('path')

const app = express()
const PORT = 5000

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
      return res.status(500).json({
        message: 'Не удалось загрузить товары'
      })
    }

    try {
      res.json(JSON.parse(data))
    } catch  {
      res.status(500).json({
        message: 'Ошибка чтения данных о товарах'
      })
    }
  })
})

// Сохранение нового заказа
app.post('/api/orders', async (req, res) => {
  const filePath = path.join(__dirname, 'data/orders.json')

  try {
    const orderData = req.body

    if (!orderData || Object.keys(orderData).length === 0) {
      return res.status(400).json({
        message: 'Данные заказа не переданы'
      })
    }

    const fileData = await fs.promises.readFile(filePath, 'utf8')
    const orders = JSON.parse(fileData)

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

app.listen(PORT, () => {
  console.log(`Сервер запущен: http://localhost:${PORT}`)
})
