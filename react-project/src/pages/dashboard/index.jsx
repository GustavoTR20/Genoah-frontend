import './style.css'
import { getPlannedCost } from '../../utils/subscriptionCosts'
import UpcomingPayments from '../../components/upcomingPayments'
import SpendingChart from '../../components/spendingChart'

function Dashboard({ subscriptions, totalMonthlyCost, annualCost }) {
  const activeSubscriptions = subscriptions.filter(
    (subscription) => subscription.status === 'Active'
  )

  const plannedCosts = activeSubscriptions
    .map(getPlannedCost)
    .filter((cost) => cost !== null)

  const totalPlannedCost = plannedCosts.reduce(
    (acc, cost) => acc + cost,
    0
  )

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
          <h2>{activeSubscriptions.length}</h2>
        </div>

        <div className='dashboard-card'>
          <span>Planned Cost</span>

          <h2>
            {plannedCosts.length > 0 || activeSubscriptions.length === 0
              ? `€${totalPlannedCost.toFixed(2)}`
              : 'Not set'}
          </h2>

          <p>
            {plannedCosts.length} of {activeSubscriptions.length}
            {' '}active services planned
          </p>
        </div>

      </div>

      <SpendingChart subscriptions={subscriptions} />

      <UpcomingPayments subscriptions={subscriptions} />

    </main>
  )
}

export default Dashboard