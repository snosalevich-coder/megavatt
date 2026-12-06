
import { useState, useEffect, useMemo, useCallback, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import ProductCard from '../components/ProductCard'
import usePageMeta from '../hooks/usePageMeta'

import {
  fetchProducts,
  selectProducts,
  selectProductsStatus,
  selectProductsError
} from '../redux/productsSlice'

function Catalog() {
  usePageMeta(
    'Каталог товаров | МегаВатт',
    'Каталог магазина МегаВатт. Выбирайте электроинструменты, ручные инструменты и наборы для ремонта и строительства.',
    'каталог инструментов, купить инструменты, электроинструменты, ручные инструменты, наборы инструментов'
  )

  const dispatch = useDispatch()

  const products = useSelector(selectProducts)
  const status = useSelector(selectProductsStatus)
  const error = useSelector(selectProductsError)

  const searchRef = useRef(null)

  const [category, setCategory] = useState('Все товары')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('default')

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts())
    }
  }, [dispatch, status])

  useEffect(() => {
    if (status === 'success') {
      searchRef.current?.focus()
    }
  }, [status])

  const categories = useMemo(() => {
    return [
      'Все товары',
      ...new Set(products.map((product) => product.category))
    ]
  }, [products])

  const filteredProducts = useMemo(() => {
    let result = [...products]

    if (category !== 'Все товары') {
      result = result.filter(
        (product) => product.category === category
      )
    }

    if (search.trim() !== '') {
      result = result.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
      )
    }

    if (sort === 'cheap') {
      result.sort((a, b) => a.price - b.price)
    }

    if (sort === 'expensive') {
      result.sort((a, b) => b.price - a.price)
    }

    if (sort === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name))
    }

    return result
  }, [products, category, search, sort])

  const handleCategoryChange = useCallback((value) => {
    setCategory(value)
  }, [])

  const handleSearchChange = useCallback((event) => {
    setSearch(event.target.value)
  }, [])

  const handleSortChange = useCallback((event) => {
    setSort(event.target.value)
  }, [])

  if (status === 'loading' || status === 'idle') {
    return (
      <main className="page-container">
        <h1>Загрузка товаров...</h1>
      </main>
    )
  }

  if (status === 'error') {
    return (
      <main className="page-container">
        <h1>Ошибка загрузки</h1>
        <p>{error}</p>
      </main>
    )
  }

  return (
    <main className="page-container">
      <div className="page-title">
        <span className="small-label">НАШ АССОРТИМЕНТ</span>
        <h1>Каталог товаров</h1>
        <p>Выберите необходимые инструменты для вашей работы</p>
      </div>

      <div className="catalog-layout">
        <aside className="catalog-sidebar">
          <h3>Категории</h3>

          <div className="category-list">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? 'active' : ''}
                onClick={() => handleCategoryChange(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </aside>

        <section className="catalog-content">
          <div className="catalog-controls">
            <input
              ref={searchRef}
              type="text"
              placeholder="Поиск товаров..."
              value={search}
              onChange={handleSearchChange}
            />

            <select value={sort} onChange={handleSortChange}>
              <option value="default">По умолчанию</option>
              <option value="cheap">Сначала дешевле</option>
              <option value="expensive">Сначала дороже</option>
              <option value="name">По названию</option>
            </select>
          </div>

          <p className="catalog-count">
            Найдено товаров: {filteredProducts.length}
          </p>

          {filteredProducts.length > 0 ? (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <p className="empty-message">
              Товары не найдены
            </p>
          )}
        </section>
      </div>
    </main>
  )
}

export default Catalog
