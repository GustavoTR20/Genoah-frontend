function Topbar({ showForm, setShowForm }) {
  return (
    <div className='topbar'>
      <h1>Subscriptions</h1>

      <button
        type='button'
        className='topbar-button'
        onClick={() => setShowForm(!showForm)}
      >
        {showForm ? 'Close' : '+ Add Subscription'}
      </button>
    </div>
  )
}

export default Topbar