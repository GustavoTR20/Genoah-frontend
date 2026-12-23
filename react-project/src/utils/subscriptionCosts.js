export function getMonthlyCost(subscription) {
  if (subscription.price == null) {
    return Number(subscription.monthlyPrice)
  }

  const price = Number(subscription.price)

  return subscription.billingCycle === 'Yearly'
    ? price / 12
    : price
}

export function getPlannedCost(subscription) {
  const duration = Number(subscription.durationMonths)

  if (!Number.isInteger(duration) || duration < 1 || duration > 12) {
    return null
  }

  if (subscription.price == null || subscription.price === '') {
    return null
  }

  const price = Number(subscription.price)

  if (!Number.isFinite(price) || price < 0) {
    return null
  }

  const payments = subscription.billingCycle === 'Yearly'
    ? Math.ceil(duration / 12)
    : duration

  return price * payments
}