import React from 'react'
import { Link, NavLink, useSearchParams } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'
import { useTheme } from '../contexts/ThemeContext'

export default function Navbar() {
  const { totalItems } = useCart()
  const { dark, toggle } = useTheme()
  const [searchParams, setSearchParams] = useSearchParams()

  const query = searchParams.get('q') || ''
  const category = searchParams.get('cat') || 'all'

  const handleQueryChange = (e) => {
    const params = new URLSearchParams(searchParams)
    if (e.target.value.trim()) params.set('q', e.target.value)
    else params.delete('q')
    setSearchParams(params)
  }

  const handleCategoryChange = (e) => {
    const params = new URLSearchParams(searchParams)
    if (e.target.value !== 'all') params.set('cat', e.target.value)
    else params.delete('cat')
    setSearchParams(params)
  }

  return (
    <header className="shadow-sm mb-3">
      {/* Top Navbar */}
      <nav className="navbar navbar-expand-lg amazon-navbar">
        <div className="container">
          <Link className="navbar-brand d-flex align-items-center" to="/">
            <img
              src="https://logos-world.net/wp-content/uploads/2020/04/Amazon-Emblem.jpg"
              alt="logo"
              width="100"
              height="32"
            />
          </Link>

          <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#navMenu">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navMenu">
            {/* Search Form */}
            <form className="d-flex align-items-stretch flex-grow-1 search-wrap" onSubmit={e => e.preventDefault()}>
              <select
                className="form-select search-select"
                value={category}
                onChange={handleCategoryChange}
              >
                <option value="all">All</option>
                <option value="electronics">Electronics</option>
                <option value="wearables">Wearables</option>
                <option value="fashion">Fashion</option>
                <option value="accessories">Accessories</option>
              </select>
              <input
                className="form-control search-input"
                placeholder="Search Amazon.in"
                value={query}
                onChange={handleQueryChange}
              />
              <button className="btn btn-amz-yellow search-btn" type="submit">🔍</button>
            </form>

            {/* Account / Cart / Theme */}
            <ul className="navbar-nav ms-lg-3 align-items-lg-center">
              <li className="nav-item me-2">
                <NavLink className="nav-link text-white small" to="/login">
                  <span className="d-block">Hello, sign in</span>
                  <strong className="d-block">Account </strong>
                </NavLink>
              </li>

              <li className="nav-item me-2">
                <NavLink className="nav-link text-white small" to="/cart">
                  <div className="position-relative">
                    <span className="cart-count badge bg-amz-yellow text-dark">{totalItems}</span>
                    <span className="fs-5">🛒</span>
                  </div>
                  <div className="d-block"><strong>Cart</strong></div>
                </NavLink>
              </li>

              <li className="nav-item">
                <button className="btn btn-sm btn-outline-light" onClick={toggle}>
                  {dark ? 'Light' : 'Dark'}
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Subnav */}
      <nav className="navbar navbar-expand amazon-subnav">
        <div className="container">
          <ul className="navbar-nav">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/?cat=bestsellers">Best Sellers</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/?cat=fashion">Fashion</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/?cat=electronics">Electronics</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/?cat=wearables">Wearables</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/?cat=accessories">Accessories</NavLink>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  )
}
