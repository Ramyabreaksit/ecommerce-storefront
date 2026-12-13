import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { count } = useCart()
  return (
    <nav>
      <Link to="/" className="logo">Basket Store</Link>
      <Link to="/cart">Cart <span className="badge">{count}</span></Link>
    </nav>
  )
}
