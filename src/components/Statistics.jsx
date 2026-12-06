
import { useEffect, useState } from 'react'

function Statistics() {
  const [stats, setStats] = useState({
    pageViews: 0,
    uniqueVisitors: 0
  })

  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

    fetch(`${apiUrl}/analytics/stats`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Не удалось получить статистику')
        }

        return response.json()
      })
      .then((data) => {
        setStats(data)
      })
      .catch((error) => {
        console.error('Ошибка загрузки статистики:', error)
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [])

  return (
    <div className="statistics">
      <p>
        Просмотров страниц: <strong>{isLoading ? '...' : stats.pageViews}</strong>
      </p>

      <p>
        Уникальных посетителей: <strong>{isLoading ? '...' : stats.uniqueVisitors}</strong>
      </p>
    </div>
  )
}

export default Statistics
