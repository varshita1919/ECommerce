import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'

export default function CartPage() {
  const { cart, updateQty, removeFromCart, totalPrice, clearCart } = useCart()
  const navigate = useNavigate()

  if (cart.length === 0) {
    return (
      <div className="card p-4">
        <h4>Your Amazon Cart is empty</h4>
        <p className="mb-3">Shop today’s deals and add items to your cart.</p>
        <Link to="/" className="btn btn-amz-yellow">Go to Homepage</Link>
      </div>
    )
  }

  return (
    <div className="row g-4">
      <div className="col-lg-8">
        <div className="list-group">
          {cart.map(item => (
            <div className="list-group-item" key={item.id}>
              <div className="d-flex">
                <img src={item.image} alt={item.title} className="rounded me-3" style={{width:110, height:90, objectFit:'cover'}} />
                <div className="flex-grow-1">
                  <h6 className="mb-1">{item.title}</h6>
                  <div className="small text-muted mb-2 text-capitalize">{item.category}</div>
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <label className="small">Qty</label>
                    <input
                      type="number"
                      min="1"
                      value={item.qty}
                      onChange={e => updateQty(item.id, Math.max(1, Number(e.target.value)))}
                      className="form-control form-control-sm"
                      style={{width:90}}
                    />
                    <button className="btn btn-link text-danger p-0" onClick={() => removeFromCart(item.id)}>
                      Remove
                    </button>
                  </div>
                  <div><strong>₹{(item.price * item.qty).toLocaleString('en-IN')}</strong></div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="d-flex justify-content-between align-items-center mt-3">
          <button className="btn btn-outline-amz" onClick={clearCart}>Clear Cart</button>
          <Link className="btn btn-link" to="/">Continue shopping</Link>
        </div>
      </div>

      <div className="col-lg-4">
        <div className="card card-body sticky-top" style={{top: '90px'}}>
          <h5 className="mb-3">Subtotal: ₹{totalPrice.toLocaleString('en-IN')}</h5>
          <button className="btn btn-amz-yellow w-100" onClick={() => navigate('/checkout')}>
            Proceed to Buy
          </button>
        </div>
      </div>
    </div>
  )
}
