import React from 'react'

export default function Banner({ query, setQuery }) {
  return (
    <section className="banner card card-body mb-4 p-0 overflow-hidden">
      <img
        className="w-100 banner-img"
        src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=1600&auto=format&fit=crop"
        alt="Deals Banner"
      />
      <div className="banner-overlay px-3 px-md-4 py-3">
        <h2 className="mb-1">Great Indian Deals</h2>
        <p className="mb-0">Up to 60% off on electronics & more</p>
        <input
          type="text"
          placeholder="Search Amazon.in"
          className="form-control mt-2"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
      </div>
    </section>
  )
}
