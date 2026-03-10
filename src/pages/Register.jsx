import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import styles from './Auth.module.css'

function Register() {
  const [name,     setName]     = useState('')
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [loading,  setLoading]  = useState(false)
  const { login } = useAuth()
  const { addToast } = useToast()
  const navigate = useNavigate()

  const handleSubmit = async () => {
    if (!name || !email || !password) {
      addToast('Please fill in all fields', 'warning')
      return
    }
    if (password.length < 6) {
      addToast('Password must be at least 6 characters', 'warning')
      return
    }
    setLoading(true)
    try {
      const res = await axios.post('http://localhost:5000/api/users/register', { name, email, password })
      login(res.data.token, res.data.user)
      addToast(`Account created! Welcome to Electro, ${res.data.user.name}! 🎉`, 'success')
      navigate('/')
    } catch (err) {
      addToast(err.response?.data?.message || 'Registration failed. Please try again.', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.top}>
          <div className={styles.icon}>⚡</div>
          <h1 className={styles.title}>Join Electro</h1>
          <p className={styles.subtitle}>Create your free account today</p>
        </div>

        <div className={styles.form}>
          <div className={styles.field}>
            <label className={styles.label}>Full Name</label>
            <input className={styles.input} type="text" placeholder="Your name"
              value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Email</label>
            <input className={styles.input} type="email" placeholder="you@example.com"
              value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Password</label>
            <input className={styles.input} type="password" placeholder="Min. 6 characters"
              value={password} onChange={e => setPassword(e.target.value)} />
          </div>
          <button className={styles.btn} onClick={handleSubmit} disabled={loading}>
            {loading ? 'Creating account…' : 'Create Account'}
          </button>
        </div>

        <p className={styles.footer}>
          Already have an account?{' '}
          <Link to="/login" className={styles.footerLink}>Login</Link>
        </p>
      </div>
    </div>
  )
}

export default Register
