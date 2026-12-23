import Trash from '../assets/trash.png'
import { getPlannedCost } from '../utils/subscriptionCosts'

function formatDuration(months) {
  if (!months) return 'No fixed duration'
  if (months === 12) return '1 year'
  if (months === 1) return '1 month'

  return `${months} months`
}

function formatDate(date) {
  if (!date) return 'Not set'

  return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC'
  })
}

function SubscriptionTable({
  filteredSubscriptions,
  statusFilter,
  setStatusFilter,
  editSubscription,
  deleteSubscription
}) {
  return (
    <>
      <div className='filters'>
        <button
          className={statusFilter === 'All' ? 'active-filter' : ''}
          onClick={() => setStatusFilter('All')}
        >
          All
        </button>

        <button
          className={statusFilter === 'Active' ? 'active-filter' : ''}
          onClick={() => setStatusFilter('Active')}
        >
          Active
        </button>

        <button
          className={statusFilter === 'Paused' ? 'active-filter' : ''}
          onClick={() => setStatusFilter('Paused')}
        >
          Paused
        </button>

        <button
          className={statusFilter === 'Cancelled' ? 'active-filter' : ''}
          onClick={() => setStatusFilter('Cancelled')}
        >
          Cancelled
        </button>
      </div>

      <div className='subscriptions-section'>
        <div className='subscriptions-header'>
          <h2>Your Subscriptions</h2>

          <span>
            {filteredSubscriptions.length} services
          </span>
        </div>

        <div className='table-header'>
          <span>Service</span>
          <span>Category</span>
          <span>Status</span>
          <span>Price</span>
          <span>Actions</span>
        </div>

        {filteredSubscriptions.map((subscription) => {
          const plannedCost = getPlannedCost(subscription)

          return (
            <div key={subscription.id} className='subscription-row'>

              <div className='table-service'>
                <div className='subscription-icon'>
                  {subscription.serviceName.charAt(0)}
                </div>

                <div>
                  <h3>{subscription.serviceName}</h3>
                  
                  <p className='billing-detail'>
                    Next payment: {formatDate(subscription.nextBillingDate)}
                  </p>
                </div>
              </div>

              <div className='table-category'>
                <span className='category-badge'>
                  {subscription.category}
                </span>
              </div>

              <div className='table-status'>
                <span
                  className={`status-badge ${subscription.status.toLowerCase()}`}
                >
                  {subscription.status}
                </span>
              </div>

              <div className='table-price'>
                <strong>
                  €{Number(
                    subscription.price ?? subscription.monthlyPrice
                  ).toFixed(2)}
                </strong>

                <span className='billing-detail'>
                  {subscription.billingCycle ?? 'Monthly'}
                </span>

                <span className='billing-detail'>
                  {formatDuration(subscription.durationMonths)}
                </span>

                <span className='billing-detail'>
                  Planned: {plannedCost !== null
                    ? `€${plannedCost.toFixed(2)}`
                    : 'Not set'}
                </span>
              </div>

              <div className='table-actions'>
                <button
                  className='edit-button'
                  onClick={() => editSubscription(subscription)}
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteSubscription(subscription.id)}
                  aria-label={`Delete ${subscription.serviceName}`}
                >
                  <img src={Trash} alt='' />
                </button>
              </div>

            </div>
          )
        })}
      </div>
    </>
  )
}

export default SubscriptionTable