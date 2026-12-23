import './style.css'

function Dashboard({ subscriptions, totalMonthlyCost, annualCost }) {
  const activeServices = subscriptions.filter(
    (subscription) => subscription.status === 'Active'
  ).length

  return (
    <main className='container dashboard-page'>
      <h1>Dashboard</h1>

      <div className='dashboard-summary'>
        <div className='dashboard-card'>
          <span>Monthly Spend</span>
          <h2>€{totalMonthlyCost.toFixed(2)}</h2>
        </div>

        <div className='dashboard-card'>
          <span>Annual Cost</span>
          <h2>€{annualCost.toFixed(2)}</h2>
        </div>

        <div className='dashboard-card'>
          <span>Total Services</span>
          <h2>{subscriptions.length}</h2>
        </div>

        <div className='dashboard-card'>
          <span>Active Services</span>
          <h2>{activeServices}</h2>
        </div>
      </div>
    </main>
  )
}

export default Dashboard