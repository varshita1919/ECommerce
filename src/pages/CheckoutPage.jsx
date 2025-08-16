import React, { useState } from 'react'
import { useCart } from '../contexts/CartContext'
import { useNavigate } from 'react-router-dom'

export default function CheckoutPage() {
  const { cart, totalPrice, clearCart } = useCart()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', address: '' })
  const [errors, setErrors] = useState({})

  if (cart.length === 0) return <p>Your cart is empty — add items before checkout.</p>

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required'
    if (form.address.trim().length < 10) e.address = 'Address too short'
    return e
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    const v = validate()
    setErrors(v)
    if (Object.keys(v).length === 0) {
      clearCart()
      alert('Order placed successfully!')
      navigate('/')
    }
  }

  return (
    <div className="row g-4">
      <div className="col-md-6">
        <div className="card card-body">
          <h5 className="mb-3">Delivery Details</h5>
          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <label className="form-label">Full name</label>
              <input
                className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                value={form.name}
                onChange={e => setForm({...form, name: e.target.value})}
              />
              {errors.name && <div className="invalid-feedback">{errors.name}</div>}
            </div>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                value={form.email}
                onChange={e => setForm({...form, email: e.target.value})}
              />
              {errors.email && <div className="invalid-feedback">{errors.email}</div>}
            </div>
            <div className="mb-3">
              <label className="form-label">Address</label>
              <textarea
                className={`form-control ${errors.address ? 'is-invalid' : ''}`}
                value={form.address}
                onChange={e => setForm({...form, address: e.target.value})}
              />
              {errors.address && <div className="invalid-feedback">{errors.address}</div>}
            </div>
            <button className="btn btn-amz-yellow" type="submit">Place Order</button>
          </form>
        </div>
      </div>

      <div className="col-md-6">
        <div className="card card-body">
          <h5 className="mb-3">Order Summary</h5>
          <ul className="list-group mb-3">
            {cart.map(item => (
              <li key={item.id} className="list-group-item d-flex justify-content-between">
                <div>{item.title} <span className="text-muted">× {item.qty}</span></div>
                <div>₹{(item.price * item.qty).toLocaleString('en-IN')}</div>
              </li>
            ))}
            <li className="list-group-item d-flex justify-content-between">
              <strong>Total</strong>
              <strong>₹{totalPrice.toLocaleString('en-IN')}</strong>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
