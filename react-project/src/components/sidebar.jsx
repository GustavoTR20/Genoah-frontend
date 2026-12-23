function Sidebar({ user, onLogout, activePage, onNavigate }) {
  return (
    <aside className='sidebar'>

      <div className='sidebar-logo'>
        <div className='logo-icon'>G</div>

        <div>
          <h2>GENOAH</h2>
          <span>Full Stack Project</span>
        </div>
      </div>

      <nav className='sidebar-nav' aria-label='Main navigation'>

        <button
          type='button'
          className={`nav-item ${activePage === 'dashboard' ? 'active' : ''}`}
          onClick={() => onNavigate('dashboard')}
          aria-current={activePage === 'dashboard' ? 'page' : undefined}
        >
          Dashboard
        </button>

        <button
          type='button'
          className={`nav-item ${activePage === 'subscriptions' ? 'active' : ''}`}
          onClick={() => onNavigate('subscriptions')}
          aria-current={activePage === 'subscriptions' ? 'page' : undefined}
        >
          Subscriptions
        </button>
      </nav>

      <div className='sidebar-profile'>
        <h3>{user.name}</h3>
        <p>{user.email}</p>

        <button
          type='button'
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