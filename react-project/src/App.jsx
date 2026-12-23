import { useState } from 'react'
import Home from './pages/home'
import Login from './pages/login'
import Register from './pages/register'
import api from './services/api'

function App() {
  const [user, setUser] = useState(null)
  const [showRegister, setShowRegister] = useState(false)
  const [registered, setRegistered] = useState(false)

  function handleLogin(data) {
    api.defaults.headers.common.Authorization = `Bearer ${data.token}`

    setUser(data.user)
  }

  function handleLogout() {
    delete api.defaults.headers.common.Authorization

    setUser(null)
    setShowRegister(false)
    setRegistered(false)
  }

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
      onShowRegister={() => {
        setRegistered(false)
        setShowRegister(true)
      }}
    />
  )
}

export default App