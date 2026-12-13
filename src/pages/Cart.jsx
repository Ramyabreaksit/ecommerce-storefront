import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { items, changeQty, removeItem, total } = useCart()

  if (items.length === 0) {
    return <p>Your cart is empty. <Link to="/">Continue Shopping</Link></p>
  }

  return (
    <>
      <h1>Your cart</h1>
      {items.map((item) => (
        <div key={item.id} className="row">
          <img src={item.image} alt="" />
          <div>
            <h2>{item.title}</h2>
            <p>${item.price.toFixed(2)} each</p>
            <button aria-label="Decrease quantity" onClick={() => changeQty(item.id, -1)}>−</button>
            <span className="qty">{item.qty}</span>
            <button aria-label="Increase quantity" onClick={() => changeQty(item.id, 1)}>+</button>
            <button className="remove" onClick={() => removeItem(item.id)}>Remove</button>
          </div>
          <p className="price">${(item.price * item.qty).toFixed(2)}</p>
        </div>
      ))}
      <p className="total">Grand total: ${total.toFixed(2)}</p>
    </>
  )
}
