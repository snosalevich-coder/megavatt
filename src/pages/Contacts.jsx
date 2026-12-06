
import { useState } from 'react'
import usePageMeta from '../hooks/usePageMeta'

function Contacts() {
  usePageMeta(
    'Контакты | МегаВатт',
    'Контактная информация интернет-магазина МегаВатт. Телефон, электронная почта и форма обратной связи.',
    'контакты МегаВатт, связаться с магазином, телефон, электронная почта, обратная связь'
  )

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  function sendMessage(event) {
    event.preventDefault()

    if (name.trim() && email.trim() && message.trim()) {
      setSent(true)
      setName('')
      setEmail('')
      setMessage('')
    }
  }

  return (
    <main className="page-container">
      <div className="page-title">
        <span className="small-label">МЫ НА СВЯЗИ</span>
        <h1>Контакты</h1>
        <p>Свяжитесь с нами, если у вас возникли вопросы</p>
      </div>

      <div className="contacts-layout">
        <div className="contact-info">
          <h2>Наши контакты</h2>
          <p>Телефон: +375 (29) 000-00-00</p>
          <p>Email: info@megavatt.by</p>
          <p>Время работы: 9:00 - 18:00</p>
          <p>Адрес: Республика Беларусь</p>
        </div>

        <form className="contact-form" onSubmit={sendMessage}>
          <h2>Напишите нам</h2>

          <label>Ваше имя</label>
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Введите имя"
            required
          />

          <label>Электронная почта</label>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Введите email"
            required
          />

          <label>Сообщение</label>
          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Напишите ваше сообщение"
            rows="5"
            required
          />

          <button type="submit" className="main-button">
            Отправить сообщение
          </button>

          {sent && (
            <p className="success-message">
              Спасибо! Ваше сообщение принято.
            </p>
          )}
        </form>
      </div>
    </main>
  )
}

export default Contacts
