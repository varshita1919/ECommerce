import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const navigate = useNavigate()

  const onSubmit = (e) => {
    e.preventDefault()
    alert(`Demo login: ${form.email}`)
    navigate('/') // redirect to homepage after alert
  }

  return (
    <div className="card p-4" style={{ maxWidth: 520, margin: '0 auto' }}>
      <h4 className="mb-3">Sign-In</h4>
      <form onSubmit={onSubmit}>
        <div className="mb-3">
          <label className="form-label">Email </label>
          <input
            type="email"
            className="form-control"
            required
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            required
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
          />
        </div>
        <button className="btn btn-amz-yellow w-100" type="submit">
          Continue
        </button>
      </form>
    </div>
  )
}
