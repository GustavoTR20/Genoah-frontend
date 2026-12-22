import { useState } from 'react'
import Home from './pages/home'
import Login from './pages/login'
import api from './services/api'

function App() {
  const [user, setUser] = useState(null)

  function handleLogin(data) {
    api.defaults.headers.common.Authorization = `Bearer ${data.token}`

    setUser(data.user)
  }

  return user ? <Home /> : <Login onLogin={handleLogin} />
}

export default App