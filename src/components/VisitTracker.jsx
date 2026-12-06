
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Получаем или создаём ID посетителя
function getVisitorId() {
  let visitorId = localStorage.getItem('megavatt-visitor-id')

  if (!visitorId) {
    visitorId = window.crypto.randomUUID()
    localStorage.setItem('megavatt-visitor-id', visitorId)
  }

  return visitorId
}

function VisitTracker() {
  const { pathname } = useLocation()

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

    const visitorId = getVisitorId()

    fetch(`${apiUrl}/analytics/visit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        visitorId,
        pagePath: pathname
      })
    }).catch((error) => {
      console.error('Ошибка учёта посещения:', error)
    })
  }, [pathname])

  return null
}

export default VisitTracker
