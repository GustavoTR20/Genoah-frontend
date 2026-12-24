import { useState } from 'react'
import api from '../../services/api'
import '../auth.css'

function Login({ onLogin, onShowRegister, registered, sessionExpired }) {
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
      setError(
        error.response?.data?.message || 'Unable to sign in'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className='auth-page'>
      <form className='auth-form' onSubmit={handleLogin}>
        <h1 className='auth-brand'>
          <img src='/favicon.svg' alt='' />
          GENOAH
        </h1>
        <h2>Sign in</h2>

        {sessionExpired && (
          <p className='auth-error' role='alert'>
            Your session has expired. Please sign in again.
          </p>
        )}
        {registered && (
          <p className='auth-success' role='status'>
            Account created successfully. Please sign in.
          </p>
        )}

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

        {error && (
          <p className='auth-error' role='alert'>{error}</p>
        )}

        <button type='submit' disabled={loading}>
          {loading ? 'Signing in...' : 'Sign in'}
        </button>

        <div className='auth-switch'>
          <span>Don't have an account?</span>

          <button
            type='button'
            className='auth-link'
            onClick={onShowRegister}
          >
            Create account
          </button>
        </div>
      </form>
    </main>
  )
}

export default Login