import { useState, useEffect, useCallback } from 'react'
import Home from './pages/home'
import Login from './pages/login'
import Register from './pages/register'
import api from './services/api'

function App() {
  const [user, setUser] = useState(null)
  const [showRegister, setShowRegister] = useState(false)
  const [registered, setRegistered] = useState(false)
  const [sessionExpired, setSessionExpired] = useState(false)

  function handleLogin(data) {
    api.defaults.headers.common.Authorization = `Bearer ${data.token}`

    setSessionExpired(false)
    setUser(data.user)
  }

  const handleLogout = useCallback(() => {
    delete api.defaults.headers.common.Authorization

    setUser(null)
    setShowRegister(false)
    setRegistered(false)
    setSessionExpired(false)
  }, [])

  useEffect(() => {
    const interceptor = api.interceptors.response.use(
      (response) => response,

      (error) => {
        const authorization = api.defaults.headers.common.Authorization

        if (
          error.response?.status === 401 &&
          authorization &&
          error.config?.headers?.get('Authorization') === authorization
        ) {
          handleLogout()
          setSessionExpired(true)
        }

        return Promise.reject(error)
      }
    )

    return () => {
      api.interceptors.response.eject(interceptor)
    }
  }, [handleLogout])

  function handleRegistered() {
    setRegistered(true)
    setShowRegister(false)
  }

  if (user) {
    return <Home user={user} onLogout={handleLogout} />
  }

  if (showRegister) {
    return (
      <Register
        onRegistered={handleRegistered}
        onShowLogin={() => setShowRegister(false)}
      />
    )
  }

  return (
    <Login
      onLogin={handleLogin}
      registered={registered}
      sessionExpired={sessionExpired}
      onShowRegister={() => {
        setRegistered(false)
        setSessionExpired(false)
        setShowRegister(true)
      }}
    />
  )
}

export default App