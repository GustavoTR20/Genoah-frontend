import Trash from '../assets/trash.png'
import { getMonthlyCost, getPlannedCost } from '../utils/subscriptionCosts'
import { formatDate } from '../utils/subscriptionDates'

function formatDuration(months) {
  if (!months) return 'No fixed duration'
  if (months === 12) return '1 year'
  if (months === 1) return '1 month'

  return `${months} months`
}

function SubscriptionTable({
  filteredSubscriptions,
  statusFilter,
  setStatusFilter,
  search,
  setSearch,
  editSubscription,
  deleteSubscription
}) {
  const filters = ['All', 'Active', 'Paused', 'Cancelled']

  return (
    <>
      <div className='subscription-toolbar'>

        <div className='filters'>
          {filters.map((filter) => (
            <button
              key={filter}
              type='button'
              className={statusFilter === filter ? 'active-filter' : ''}
              aria-pressed={statusFilter === filter}
              onClick={() => setStatusFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <input
          className='search-input'
          placeholder='Search subscriptions...'
          aria-label='Search subscriptions'
          type='search'
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

      </div>

      <div className='subscriptions-section'>

        <div className='subscriptions-header'>
          <h2>Your Subscriptions</h2>

          <span>
            {filteredSubscriptions.length}{' '}
            {filteredSubscriptions.length === 1 ? 'service' : 'services'}
          </span>
        </div>

        <div className='table-header'>
          <span>Service</span>
          <span>Category</span>
          <span>Status</span>
          <span>Monthly Price</span>
          <span>Actions</span>
        </div>

        {filteredSubscriptions.length === 0 && (
          <div className='empty-subscriptions'>
            <h3>No subscriptions found</h3>

            <p>
              Add a subscription or try changing your filters.
            </p>
          </div>
        )}

        {filteredSubscriptions.map((subscription) => {
          const plannedCost = getPlannedCost(subscription)

          return (
            <div key={subscription.id} className='subscription-row'>

              <div className='table-service'>
                <div className='subscription-icon'>
                  {subscription.serviceName.charAt(0).toUpperCase()}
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

                <div className='table-price-main'>
                  <strong>
                    €{getMonthlyCost(subscription).toFixed(2)}
                  </strong>

                  <span className='billing-detail'>
                    {subscription.billingCycle ?? 'Monthly'}
                  </span>
                </div>

                <div className='table-price-plan'>
                  <span className='billing-detail'>
                    {formatDuration(subscription.durationMonths)}
                  </span>

                  <span className='billing-detail'>
                    Planned: {plannedCost !== null
                      ? `€${plannedCost.toFixed(2)}`
                      : 'Not set'}
                  </span>
                </div>

              </div>

              <div className='table-actions'>
                <button
                  type='button'
                  className='edit-button'
                  onClick={() => editSubscription(subscription)}
                >
                  Edit
                </button>

                <button
                  type='button'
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