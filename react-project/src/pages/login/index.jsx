import { useState } from 'react'
import api from '../../services/api'
import './style.css'

function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleLogin(event) {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await api.post('/login', {
        email,
        password
      })

      onLogin(response.data)

    } catch (error) {
      setError(error.response?.data?.message || 'Unable to sign in')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className='login-page'>
      <form className='login-form' onSubmit={handleLogin}>
        <h1>GENOAH</h1>
        <h2>Sign in</h2>

        <label htmlFor='email'>Email</label>
        <input
          id='email'
          type='email'
          placeholder='Enter your email'
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete='email'
          required
        />

        <label htmlFor='password'>Password</label>
        <input
          id='password'
          type='password'
          placeholder='Enter your password'
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete='current-password'
          required
        />

        {error && <p className='login-error' role='alert'>{error}</p>}

        <button type='submit' disabled={loading}>
          {loading ? 'Signing in...' : 'Sign in'}
        </button>
      </form>
    </main>
  )
}

export default Login