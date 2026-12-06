
import { Link } from 'react-router-dom'
import Statistics from './Statistics'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div>
          <Link to="/" className="footer-logo">
            ⚡ МегаВатт
          </Link>
          <p>
            Интернет-магазин инструментов
            для ремонта и строительства.
          </p>
        </div>

        <div>
          <h3>Навигация</h3>
          <Link to="/">Главная</Link>
          <Link to="/catalog">Каталог</Link>
          <Link to="/about">О нас</Link>
          <Link to="/contacts">Контакты</Link>
        </div>

        <div>
          <h3>Контакты</h3>
          <p>Телефон: +375 (29) 000-00-00</p>
          <p>Email: info@megavatt.by</p>
          <p>Время работы: 9:00 - 18:00</p>
        </div>

        <div>
          <h3>Статистика сайта</h3>
          <Statistics />
        </div>
      </div>

      <div className="footer-author">
        <h3>Информация об авторе проекта</h3>
        <p>ФИО: Носалевич Сергей Дмитриевич</p>
        <p>Факультет: Информационных технологий</p>
        <p>Специальность: Информационные системы и технологии</p>
        <p>Курс: 2</p>
        <p>Год: 2026</p>
      </div>

      <div className="footer-bottom">
        © 2026 МегаВатт. Все права защищены.
      </div>
    </footer>
  )
}

export default Footer
