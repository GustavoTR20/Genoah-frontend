import { useState } from 'react'
import api from '../../services/api'
import '../auth.css'

function Register({ onRegistered, onShowLogin }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleRegister(event) {
    event.preventDefault()

    setError('')
    setLoading(true)

    try {
      await api.post('/register', {
        name,
        email,
        password
      })

      onRegistered()
    } catch (error) {
      setError(
        error.response?.data?.message || 'Unable to create account'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className='auth-page'>
      <form className='auth-form' onSubmit={handleRegister}>
        <h1 className='auth-brand'>
          <img src='/favicon.svg' alt='' />
          GENOAH
        </h1>
        <h2>Create account</h2>

        <label htmlFor='name'>Name</label>

        <input
          id='name'
          type='text'
          placeholder='Enter your name'
          value={name}
          onChange={(event) => setName(event.target.value)}
          autoComplete='name'
          required
        />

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
          placeholder='At least 15 characters'
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete='new-password'
          minLength={15}
          required
        />

        {error && (
          <p className='auth-error' role='alert'>{error}</p>
        )}

        <button type='submit' disabled={loading}>
          {loading ? 'Creating account...' : 'Create account'}
        </button>

        <div className='auth-switch'>
          <span>Already have an account?</span>

          <button
            type='button'
            className='auth-link'
            onClick={onShowLogin}
          >
            Sign in
          </button>
        </div>
      </form>
    </main>
  )
}

export default Register