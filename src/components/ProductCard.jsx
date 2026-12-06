
import { Link } from 'react-router-dom'
import  useCart  from '../context/useCart'
import styles from './ProductCard.module.css'

function ProductCard({ product }) {
  const { addToCart } = useCart()

  return (
    <div className={styles.card}>
      <Link to={`/product/${product.id}`} className={styles.image}>
        <img src={product.image} alt={product.name} />
      </Link>

      <div className={styles.info}>
        <span className={styles.category}>
          {product.category}
        </span>

        <Link to={`/product/${product.id}`} className={styles.name}>
          {product.name}
        </Link>

        <div className={styles.bottom}>
          <strong className={styles.price}>
            {product.price.toLocaleString('ru-BY')} BYN
          </strong>

          <button
            className={styles.button}
            onClick={() => addToCart(product)}
          >
            В корзину
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
