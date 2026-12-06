
import { Link, useParams } from 'react-router-dom'
import products from '../data/products'
import  useCart  from '../context/useCart'
import usePageMeta from '../hooks/usePageMeta'

function ProductPage() {
  const { id } = useParams()
  const { addToCart } = useCart()

  const product = products.find((item) => item.id === Number(id))

  usePageMeta(
    product
      ? `${product.name} | МегаВатт`
      : 'Товар не найден | МегаВатт',

    product
      ? `${product.name}. ${product.description} Цена: ${product.price.toLocaleString('ru-BY')} BYN. Купить в магазине МегаВатт.`
      : 'Запрашиваемый товар не найден. Посмотрите другие инструменты в каталоге МегаВатт.',

    product
      ? `${product.name}, ${product.category}, купить инструмент, МегаВатт`
      : 'каталог инструментов, МегаВатт'
  )

  if (!product) {
    return (
      <main className="page-container">
        <h1>Товар не найден</h1>
        <Link to="/catalog">Вернуться в каталог</Link>
      </main>
    )
  }

  return (
    <main className="page-container">
      <Link to="/catalog" className="back-link">
        ← Вернуться в каталог
      </Link>

      <div className="product-detail">
        <img src={product.image} alt={product.name} />

        <div className="product-detail-info">
          <span className="small-label">{product.category}</span>
          <h1>{product.name}</h1>
          <p>{product.description}</p>

          <h2>{product.price.toLocaleString('ru-BY')} BYN</h2>

          <button className="main-button" onClick={() => addToCart(product)}>
            Добавить в корзину
          </button>

          <div className="product-features">
            <h3>Характеристики</h3>
            {product.features.map((feature, index) => (
              <p key={index}>• {feature}</p>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

export default ProductPage
