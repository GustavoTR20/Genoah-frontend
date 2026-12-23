import './style.css'
import { getPlannedCost } from '../../utils/subscriptionCosts'
import UpcomingPayments from '../../components/upcomingPayments'
import SpendingChart from '../../components/spendingChart'

function Dashboard({
  subscriptions,
  totalMonthlyCost,
  annualCost,
  onAddSubscription
}) {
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

      <div className='dashboard-header'>
        <h1>Dashboard</h1>

        <button
          type='button'
          className='topbar-button dashboard-add-button'
          onClick={onAddSubscription}
        >
          + Add Subscription
        </button>
      </div>

      <div className='dashboard-summary'>

        <div className='dashboard-card primary-card'>
          <span>Monthly Spend</span>
          <h2>€{totalMonthlyCost.toFixed(2)}</h2>
          <p>Active subscriptions</p>
        </div>

        <div className='dashboard-card'>
          <span>Services</span>
          <h2>{subscriptions.length}</h2>
          <p>{activeSubscriptions.length} active services</p>
        </div>

        <div className='dashboard-card primary-card'>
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

        <div className='dashboard-card'>
          <span>Annual Cost</span>
          <h2>€{annualCost.toFixed(2)}</h2>
          <p>12-month estimate</p>
        </div>

      </div>

      <SpendingChart subscriptions={subscriptions} />

      <UpcomingPayments subscriptions={subscriptions} />

    </main>
  )
}

export default Dashboard