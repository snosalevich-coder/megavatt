
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'

import ProductCard from '../components/ProductCard'
import usePageMeta from '../hooks/usePageMeta'

import {
  fetchProducts,
  selectProducts,
  selectProductsStatus,
  selectProductsError
} from '../redux/productsSlice'

function Home() {
  usePageMeta(
    'МегаВатт | Магазин инструментов',
    'Интернет-магазин МегаВатт. Электроинструменты, ручные инструменты и наборы для ремонта и строительства.',
    'МегаВатт, инструменты, электроинструменты, дрели, шуруповёрты, магазин инструментов'
  )

  const dispatch = useDispatch()

  const products = useSelector(selectProducts)
  const status = useSelector(selectProductsStatus)
  const error = useSelector(selectProductsError)

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts())
    }
  }, [dispatch, status])

  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <span className="hero-label">МАГАЗИН ИНСТРУМЕНТОВ</span>
          <h1>Надёжные инструменты для ваших задач</h1>
          <p>
            Всё необходимое для ремонта, строительства
            и работы в мастерской в одном месте.
          </p>
          <Link to="/catalog" className="main-button">
            Перейти в каталог
          </Link>
        </div>

        <div className="hero-image">
          <img
            src="/images/repair-kit.jpg"
            alt="Набор инструментов для мастерской"
          />
        </div>
      </section>

      <section className="home-intro">
        <div>
          <h2>Инструменты для дела, ремонта и творчества</h2>
          <p>
            В «МегаВатт» собраны решения для домашних мастеров,
            ремонта и строительных задач. Выбирайте подходящий
            инструмент и знакомьтесь с характеристиками в каталоге.
          </p>
        </div>
        <Link to="/about">Подробнее о магазине →</Link>
      </section>

      <section className="advantages">
        <div className="advantage">
          <span>🚚</span>
          <h3>Доставка по Беларуси</h3>
          <p>Информация о доставке и способах получения заказа</p>
        </div>
        <div className="advantage">
          <span>🛡️</span>
          <h3>Гарантия качества</h3>
          <p>Помогаем выбрать инструмент для ваших задач</p>
        </div>
        <div className="advantage">
          <span>💳</span>
          <h3>Удобная оплата</h3>
          <p>Цены указаны в белорусских рублях</p>
        </div>
        <div className="advantage">
          <span>🔧</span>
          <h3>Разные категории</h3>
          <p>Инструменты для дома, ремонта и мастерской</p>
        </div>
      </section>

      <section className="home-categories">
        <div className="section-heading">
          <div>
            <span className="small-label">ВЫБИРАЙТЕ ПО ЗАДАЧАМ</span>
            <h2>Категории товаров</h2>
          </div>
          <Link to="/catalog">Весь каталог →</Link>
        </div>

        <div className="home-categories-grid">
          <Link to="/catalog" className="home-category">
            <span>⚡</span>
            <div>
              <h3>Электроинструменты</h3>
              <p>Дрели, шуруповёрты и инструменты для ремонта</p>
            </div>
          </Link>

          <Link to="/catalog" className="home-category">
            <span>🔨</span>
            <div>
              <h3>Ручные инструменты</h3>
              <p>Ключи, отвёртки, молотки и наборы</p>
            </div>
          </Link>

          <Link to="/catalog" className="home-category">
            <span>🧰</span>
            <div>
              <h3>Наборы инструментов</h3>
              <p>Практичные комплекты для мастерской и дома</p>
            </div>
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <span className="small-label">НАШ АССОРТИМЕНТ</span>
            <h2>Популярные товары</h2>
          </div>
          <Link to="/catalog">Весь каталог →</Link>
        </div>

        {status === 'loading' && (
          <p>Загружаем товары...</p>
        )}

        {status === 'error' && (
          <p>Ошибка загрузки товаров: {error}</p>
        )}

        {status === 'success' && (
          <div className="products-list">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      <section className="home-how">
        <h2>Как выбрать инструмент?</h2>
        <div className="home-how-grid">
          <div className="home-how-item">
            <span className="home-how-number">1</span>
            <div>
              <h3>Определите задачу</h3>
              <p>Подумайте, для каких работ вам нужен инструмент.</p>
            </div>
          </div>
          <div className="home-how-item">
            <span className="home-how-number">2</span>
            <div>
              <h3>Изучите каталог</h3>
              <p>Сравните описание, характеристики и стоимость товаров.</p>
            </div>
          </div>
          <div className="home-how-item">
            <span className="home-how-number">3</span>
            <div>
              <h3>Добавьте в корзину</h3>
              <p>Соберите нужные товары в одном заказе.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sale-banner">
        <div>
          <span>ВЫБОР ДЛЯ ВАШЕЙ МАСТЕРСКОЙ</span>
          <h2>Время обновить свою мастерскую!</h2>
          <p>Подберите необходимые инструменты в нашем каталоге.</p>
          <Link to="/catalog" className="dark-button">
            Смотреть товары
          </Link>
        </div>
        <div className="sale-decoration">МВ</div>
      </section>
    </>
  )
}

export default Home
