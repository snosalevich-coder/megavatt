
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

function Statistics() {
  const [stats, setStats] = useState({
    pageViews: 0,
    uniqueVisitors: 0
  })

  const [isLoading, setIsLoading] = useState(true)
  const { pathname } = useLocation()

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

    async function loadStatistics() {
      try {
        const response = await fetch(`${apiUrl}/analytics/stats`)

        if (!response.ok) {
          throw new Error('Не удалось получить статистику')
        }

        const data = await response.json()

        setStats(data)
      } catch (error) {
        console.error('Ошибка загрузки статистики:', error)
      } finally {
        setIsLoading(false)
      }
    }

    loadStatistics()
  }, [pathname])

  return (
    <div className="statistics">
      <p>
        Просмотров страниц:{' '}
        <strong>{isLoading ? '...' : stats.pageViews}</strong>
      </p>

      <p>
        Уникальных посетителей:{' '}
        <strong>{isLoading ? '...' : stats.uniqueVisitors}</strong>
      </p>
    </div>
  )
}

export default Statistics
