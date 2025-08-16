import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function ProductCard({ product, onAdd }) {
  const navigate = useNavigate()

  const goToDetails = () => {
    navigate(`/product/${product.id}`)
  }

  return (
    <div
      className="card product-card h-100"
      style={{ cursor: 'pointer' }}
      onClick={goToDetails}
    >
      <img src={product.image} className="card-img-top p-3 product-img" alt={product.title} />
      <div className="card-body d-flex flex-column">
        <h6 className="card-title mb-1">{product.title}</h6>
        <div className="small text-muted mb-2 text-capitalize">{product.category}</div>
        <div className="mb-2">
          <span className="badge bg-success me-2">★ {product.rating}</span>
        </div>
        <div className="mt-auto">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <strong className="price">₹{product.price.toLocaleString('en-IN')}</strong>
          </div>
          <div className="d-flex gap-2">
            <button
              className="btn btn-amz-yellow btn-sm"
              onClick={(e) => {
                e.stopPropagation() // prevent triggering goToDetails
                onAdd(product)
              }}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
