import { useState } from 'react'

function Sidebar({ user, onLogout, activePage, onNavigate }) {
  const [showProfile, setShowProfile] = useState(false)

  return (
    <aside className='sidebar'>

      <div className='sidebar-header'>

        <div className='sidebar-logo'>
          <div className='logo-icon'>G</div>

          <div>
            <h2>GENOAH</h2>
            <span>Full Stack Project</span>
          </div>
        </div>

        <button
          type='button'
          className='profile-toggle'
          aria-label='Account menu'
          aria-expanded={showProfile}
          aria-controls='sidebar-profile'
          onClick={() => setShowProfile(!showProfile)}
        >
          {user.name.charAt(0).toUpperCase()}
        </button>

      </div>

      <nav className='sidebar-nav'>

        <button
          className={`nav-item ${activePage === 'dashboard' ? 'active' : ''}`}
          aria-current={activePage === 'dashboard' ? 'page' : undefined}
          onClick={() => onNavigate('dashboard')}
        >
          Dashboard
        </button>

        <button
          className={`nav-item ${activePage === 'subscriptions' ? 'active' : ''}`}
          aria-current={activePage === 'subscriptions' ? 'page' : undefined}
          onClick={() => onNavigate('subscriptions')}
        >
          Subscriptions
        </button>

      </nav>

      <div
        id='sidebar-profile'
        className={`sidebar-profile ${showProfile ? 'profile-open' : ''}`}
      >
        <h3>{user.name}</h3>
        <p>{user.email}</p>

        <button
          className='signout-button'
          onClick={onLogout}
        >
          Sign out
        </button>
      </div>

    </aside>
  )
}

export default Sidebar