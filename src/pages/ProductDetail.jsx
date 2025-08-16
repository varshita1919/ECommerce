import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import products from '../data/products'
import { useCart } from '../contexts/CartContext'

export default function ProductDetail() {
  const { id } = useParams()
  const product = products.find(p => p.id === id)
  const { addToCart } = useCart()
  const [qty, setQty] = useState(1)
  const navigate = useNavigate()

  if (!product) return <p>Product not found.</p>

  return (
    <div className="card mb-4">
      <div className="row g-0">
        <div className="col-md-5 p-3">
          <img src={product.image} className="img-fluid rounded product-detail-img" alt={product.title} />
        </div>
        <div className="col-md-7">
          <div className="card-body">
            <h3 className="card-title">{product.title}</h3>
            <div className="mb-2"><span className="badge bg-success">★ {product.rating}</span></div>
            <p className="text-muted small text-capitalize">{product.category}</p>
            <p>{product.description}</p>

            <h4 className="text-primary mb-3">₹{product.price.toLocaleString('en-IN')}</h4>

            <div className="d-flex align-items-center gap-2 mb-3">
              <label className="small">Qty</label>
              <input
                type="number"
                min="1"
                value={qty}
                onChange={e => setQty(Math.max(1, Number(e.target.value)))}
                className="form-control"
                style={{width:90}}
              />
            </div>

            <div className="d-flex gap-2">
              <button className="btn btn-amz-yellow" onClick={() => { addToCart(product, qty); navigate('/cart') }}>
                Buy Now
              </button>
              <button className="btn btn-outline-amz" onClick={() => addToCart(product, qty)}>
                Add to Cart
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}
