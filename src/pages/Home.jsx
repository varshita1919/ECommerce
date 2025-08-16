import React, { useEffect, useMemo, useState } from 'react'
// import Banner from '../components/Banner'
import ProductCard from '../components/ProductCard'
import productsData from '../data/products'
import { useCart } from '../contexts/CartContext'
import Loader from '../components/Loader'
import { useSearchParams } from 'react-router-dom'

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [loading, setLoading] = useState(true)

  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [category, setCategory] = useState(searchParams.get('cat') || 'all')
  const [priceRange, setPriceRange] = useState(searchParams.get('price') || 'all')

  const { addToCart } = useCart()
  const categories = useMemo(() => ['all', ...new Set(productsData.map(p => p.category))], [])

  // Loader delay for better UX
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(t)
  }, [])

  // Sync state whenever URL changes
  useEffect(() => {
    setQuery(searchParams.get('q') || '')
    setCategory(searchParams.get('cat') || 'all')
    setPriceRange(searchParams.get('price') || 'all')
  }, [searchParams])

  // Keep URL params synced when user types/selects filters
  useEffect(() => {
    const params = {}
    if (query.trim()) params.q = query.trim()
    if (category !== 'all') params.cat = category
    if (priceRange !== 'all') params.price = priceRange
    setSearchParams(params, { replace: true })
  }, [query, category, priceRange])

  // Filter products based on query, category, and price range
  const filtered = useMemo(() => {
    let items = productsData

    if (query) items = items.filter(p => p.title.toLowerCase().includes(query.toLowerCase()))
    if (category !== 'all') items = items.filter(p => p.category === category)
    if (priceRange === 'below1k') items = items.filter(p => p.price < 1000)
    if (priceRange === '1kto5k') items = items.filter(p => p.price >= 1000 && p.price <= 5000)
    if (priceRange === 'above5k') items = items.filter(p => p.price > 5000)

      if (category === 'bestsellers') {
        items = productsData.filter(p => p.rating > 4.3)
      }

    return items
  }, [query, category, priceRange])

  if (loading) return <Loader />

  return (
    <>
      {/* Carousel */}
      <section className="mb-4">
        <div id="homeCarousel" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img
                src="https://images-eu.ssl-images-amazon.com/images/G/31/2025/GW/UBS/Unrec/PC/Under_399_WA._CB803827935_.jpg"
                className="d-block w-100"
                alt="Slide 1"
                style={{ height: '300px', objectFit: 'cover' ,objectPosition: 'top' }}
              />
            </div>
            <div className="carousel-item">
              <img
                src="https://images-eu.ssl-images-amazon.com/images/G/31/Sudipta/AugART25/GW/high-res._CB803664281_.jpg"
                className="d-block w-100"
                alt="Slide 2"
                style={{ height: '300px', objectFit: 'cover',objectPosition: 'top'  }}
              />
            </div>
            <div className="carousel-item">
              <img
                src="https://images-eu.ssl-images-amazon.com/images/G/31/2025/GW/UBS/Unrec/PC/Under_399_MA._CB803827935_.jpg"
                className="d-block w-100"
                alt="Slide 3"
                style={{ height: '300px', objectFit: 'cover',objectPosition: 'top'  }}
              />
            </div>
          </div>
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#homeCarousel"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#homeCarousel"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </section>

      {/* Banner */}
     

      {/* Filter options */}
      <section id="products" className="mb-4">
        <div className="card p-3 mb-3">
          <div className="row g-2 align-items-center">
            <div className="col-6 col-md-3">
              <select
                className="form-select text-capitalize"
                value={category}
                onChange={e => setCategory(e.target.value)}
              >
                {categories.map(c => (
                  <option key={c} value={c}>
                    {c[0].toUpperCase() + c.slice(1)}
                  </option>
                ))}
                <option value="bestsellers">Best Sellers</option>
              </select>
            </div>
            <div className="col-6 col-md-3">
              <select
                className="form-select"
                value={priceRange}
                onChange={e => setPriceRange(e.target.value)}
              >
                <option value="all">All prices</option>
                <option value="below1k">Below ₹1,000</option>
                <option value="1kto5k">₹1,000 — ₹5,000</option>
                <option value="above5k">Above ₹5,000</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product grid */}
        <div className="row g-3">
          {filtered.length > 0 ? (
            filtered.map(p => (
              <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={p.id}>
                <ProductCard product={p} onAdd={addToCart} />
              </div>
            ))
          ) : (
            <div className="col-12">
              <div className="card card-body text-center">No products found.</div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
