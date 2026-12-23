import { getMonthlyCost } from './subscriptionCosts'
import { getTodayDate } from './subscriptionDates'

export function getSpendingForecast(subscriptions) {
  const today = getTodayDate()

  const activeSubscriptions = subscriptions.filter(
    (subscription) => subscription.status === 'Active'
  )

  const scheduledSubscriptions = activeSubscriptions.filter(
    (subscription) =>
      subscription.nextBillingDate &&
      subscription.nextBillingDate >= today
  )

  const [year, month] = today.split('-').map(Number)

  const forecast = Array.from({ length: 12 }, (_, index) => {
    const date = new Date(year, month - 1 + index, 1)

    const currentMonth =
      date.getFullYear() * 12 + date.getMonth()

    const amount = scheduledSubscriptions.reduce((total, subscription) => {
      const [startYear, startMonth] =
        subscription.nextBillingDate.split('-').map(Number)

      const firstMonth = startYear * 12 + startMonth - 1

      const elapsedMonths = currentMonth - firstMonth

      const duration = subscription.durationMonths

      if (
        elapsedMonths < 0 ||
        (duration != null && elapsedMonths >= duration)
      ) {
        return total
      }

      return total + getMonthlyCost(subscription)
    }, 0)

    return {
      month: date.toLocaleDateString('en-GB', {
        month: 'short'
      }),
      label: date.toLocaleDateString('en-GB', {
        month: 'short',
        year: 'numeric'
      }),
      amount: Number(amount.toFixed(2))
    }
  })

  return {
    forecast,
    activeCount: activeSubscriptions.length,
    scheduledCount: scheduledSubscriptions.length
  }
}