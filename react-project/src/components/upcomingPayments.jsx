import { formatDate, getTodayDate } from '../utils/subscriptionDates'
import { getMonthlyCost } from '../utils/subscriptionCosts'

function UpcomingPayments({ subscriptions }) {
  const today = getTodayDate()

  const upcomingPayments = subscriptions
    .filter((subscription) =>
      subscription.status === 'Active' &&
      subscription.nextBillingDate &&
      subscription.nextBillingDate >= today
    )
    .sort((a, b) =>
      a.nextBillingDate.localeCompare(b.nextBillingDate)
    )

  const pastPayments = subscriptions.filter(
    (subscription) =>
      subscription.status === 'Active' &&
      subscription.nextBillingDate &&
      subscription.nextBillingDate < today
  )

  return (
    <section className='upcoming-payments'>

      <h2>Upcoming Payments</h2>

      {upcomingPayments.length === 0 ? (
        <p className='empty-payments'>
          No upcoming payments.
        </p>
      ) : (
        <div className='payments-list'>

          <div className='payments-table-header'>
            <span>Service</span>
            <span>Next Payment</span>
            <span>Billing Cycle</span>
            <span>Monthly Price</span>
          </div>

          {upcomingPayments.map((subscription) => (
            <div className='payment-item' key={subscription.id}>

              <div className='payment-service'>
                <div className='subscription-icon'>
                  {subscription.serviceName.charAt(0)}
                </div>

                <h3>{subscription.serviceName}</h3>
              </div>

              <div className='payment-date'>
                {subscription.nextBillingDate === today
                  ? 'Today'
                  : formatDate(subscription.nextBillingDate)}
              </div>

              <div className='payment-cycle'>
                {subscription.billingCycle ?? 'Monthly'}
              </div>

              <div className='payment-price'>
                <span className='payment-mobile-label'>
                  Monthly Price
                </span>

                €{getMonthlyCost(subscription).toFixed(2)}
              </div>

            </div>
          ))}

        </div>
      )}

      {pastPayments.length > 0 && (
        <p className='payment-notice'>
          {pastPayments.length} active service(s) have past payment
          dates. Update them in Subscriptions.
        </p>
      )}

    </section>
  )
}

export default UpcomingPayments