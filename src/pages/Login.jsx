import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import styles from './Auth.module.css'

function Login() {
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [loading,  setLoading]  = useState(false)
  const { login } = useAuth()
  const { addToast } = useToast()
  const navigate = useNavigate()

  const handleLogin = async () => {
    if (!email || !password) {
      addToast('Please fill in all fields', 'warning')
      return
    }
    setLoading(true)
    try {
      const res = await axios.post('http://localhost:5000/api/users/login', { email, password })
      login(res.data.token, res.data.user)
      addToast(`Welcome back, ${res.data.user.name}! 👋`, 'success')
      navigate('/')
    } catch (err) {
      addToast(err.response?.data?.message || 'Login failed. Please try again.', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleKey = (e) => { if (e.key === 'Enter') handleLogin() }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.top}>
          <div className={styles.icon}>⚡</div>
          <h1 className={styles.title}>Welcome back</h1>
          <p className={styles.subtitle}>Sign in to your Electro account</p>
        </div>

        <div className={styles.form}>
          <div className={styles.field}>
            <label className={styles.label}>Email</label>
            <input className={styles.input} type="email" placeholder="you@example.com"
              value={email} onChange={e => setEmail(e.target.value)} onKeyDown={handleKey} />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Password</label>
            <input className={styles.input} type="password" placeholder="••••••••"
              value={password} onChange={e => setPassword(e.target.value)} onKeyDown={handleKey} />
          </div>
          <button className={styles.btn} onClick={handleLogin} disabled={loading}>
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </div>

        <p className={styles.footer}>
          Don&apos;t have an account?{' '}
          <Link to="/register" className={styles.footerLink}>Register</Link>
        </p>
      </div>
    </div>
  )
}

export default Login
