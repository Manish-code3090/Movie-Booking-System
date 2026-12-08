import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Register() {
  const { signUp } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', email: '', password: '', role: 'CUSTOMER' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const update = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }))

  const submit = async () => {
    setBusy(true)
    setError('')
    try {
    //  console.log("form data", form)
      const message = await signUp(form)
      navigate('/login', { replace: true })
    } catch (err) {
      console.error(err)
      setError(err.response?.data?.message || err.message || 'Registration failed')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="auth-card">
      <h1>Create account</h1>
      <label>
        Username
        <input type="text" value={form.username} onChange={update('username')} autoComplete="username" />
      </label>
      <label>
        Email
        <input type="email" value={form.email} onChange={update('email')} autoComplete="email" />
      </label>
      <label>
        Password
        <input type="password" value={form.password} onChange={update('password')} autoComplete="new-password" />
      </label>
      <label>
        Account type
        <select value={form.role} onChange={update('role')}>
          <option value="CUSTOMER">Customer</option>
          <option value="THEATRE_OWNER">Theatre owner</option>
        </select>
      </label>
      {error && <p className="status-box error" role="alert">{"Error occurred"}</p> }
      <button type="button" className="primary" disabled={busy} onClick={submit}>{busy ? 'Creating…' : 'Create account'}</button>
      <p>Already registered? <Link to="/login">Log in</Link></p>
    </div>
  )
}
