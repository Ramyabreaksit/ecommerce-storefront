import { Link, useParams } from 'react-router-dom'
import useFetch from '../useFetch'
import { useCart } from '../context/CartContext'

export default function ProductDetails() {
  const { id } = useParams()
  const { data: product, loading, error } = useFetch(`/products/${id}`)
  const { addToCart } = useCart()

  if (loading) return <p role="status">Loading product…</p>
  if (error || !product.id) return <p role="alert">Product not found or failed to load. <Link to="/">Back to products</Link></p>

  return (
    <div className="details">
      <img src={product.image} alt={product.title} />
      <div>
        <Link to="/">Back to products</Link>
        <h1>{product.title}</h1>
        <p>{product.category}, ★ {product.rating.rate} ({product.rating.count} ratings)</p>
        <p>{product.description}</p>
        <p className="price">${product.price.toFixed(2)}</p>
        <button onClick={() => addToCart(product)}>Add to cart</button>
      </div>
    </div>
  )
}
