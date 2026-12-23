import { useState } from 'react'
import { getPlannedCost } from '../utils/subscriptionCosts'

function SubscriptionForm({ subscription, onSave }) {
    const [formData, setFormData] = useState({
        serviceName: subscription?.serviceName ?? '',
        price: subscription?.price ?? subscription?.monthlyPrice ?? '',
        accountEmail: subscription?.accountEmail ?? '',
        category: subscription?.category ?? '',
        status: subscription?.status ?? '',
        billingCycle: subscription?.billingCycle ?? 'Monthly',
        nextBillingDate: subscription?.nextBillingDate ?? '',
        durationMonths: subscription?.billingCycle === 'Yearly'
            ? '12'
            : subscription?.durationMonths ?? ''
    })

    const [error, setError] = useState('')
    const [saving, setSaving] = useState(false)

    function handleChange(event) {
        const { name, value } = event.target

        if (name === 'billingCycle') {
            setFormData((previousData) => ({
                ...previousData,
                billingCycle: value,
                durationMonths: value === 'Yearly' ? '12' : ''
            }))

            return
        }

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }))
    }

    async function handleSubmit(event) {
        event.preventDefault()

        setError('')
        setSaving(true)

        try {
            await onSave({
                ...formData,
                nextBillingDate: formData.nextBillingDate || null,
                durationMonths: formData.durationMonths
                    ? Number(formData.durationMonths)
                    : null
            })
        } catch (error) {
            if (error.response?.status !== 401) {
                setError(
                    error.response?.data?.message || 'Unable to save subscription'
                )
            }
        } finally {
            setSaving(false)
        }
    }

    const plannedCost = getPlannedCost(formData)

    return (
        <form className='subscription-form' onSubmit={handleSubmit}>

            <label className='subscription-field'>
                Service Name
                <input
                    name='serviceName'
                    type='text'
                    value={formData.serviceName}
                    onChange={handleChange}
                    required
                />
            </label>

            <label className='subscription-field'>
                Billing Price (€)
                <input
                    name='price'
                    type='number'
                    min='0'
                    step='0.01'
                    value={formData.price}
                    onChange={handleChange}
                    required
                />
            </label>

            <label className='subscription-field'>
                Account Email
                <input
                    name='accountEmail'
                    type='email'
                    value={formData.accountEmail}
                    onChange={handleChange}
                    required
                />
            </label>

            <label className='subscription-field'>
                Category
                <select
                    name='category'
                    value={formData.category}
                    onChange={handleChange}
                    required
                >
                    <option value='' disabled>Select Category</option>
                    <option value='Streaming'>Streaming</option>
                    <option value='Music'>Music</option>
                    <option value='Cloud'>Cloud</option>
                    <option value='Fitness'>Fitness</option>
                    <option value='Software'>Software</option>
                    <option value='Education'>Education</option>
                </select>
            </label>

            <label className='subscription-field'>
                Status
                <select
                    name='status'
                    value={formData.status}
                    onChange={handleChange}
                    required
                >
                    <option value='' disabled>Select Status</option>
                    <option value='Active'>Active</option>
                    <option value='Paused'>Paused</option>
                    <option value='Cancelled'>Cancelled</option>
                </select>
            </label>

            <label className='subscription-field'>
                Billing Cycle
                <select
                    name='billingCycle'
                    value={formData.billingCycle}
                    onChange={handleChange}
                >
                    <option value='Monthly'>Monthly</option>
                    <option value='Yearly'>Yearly</option>
                </select>
            </label>

            <label className='subscription-field'>
                Next Payment Date
                <input
                    name='nextBillingDate'
                    type='date'
                    value={formData.nextBillingDate}
                    onChange={handleChange}
                />
            </label>

            <label className='subscription-field'>
                Duration

                <select
                    name='durationMonths'
                    value={formData.durationMonths}
                    onChange={handleChange}
                >
                    {formData.billingCycle === 'Yearly' ? (
                        <option value='12'>1 year</option>
                    ) : (
                        <>
                            <option value=''>No fixed duration</option>

                            {Array.from({ length: 11 }, (_, index) => {
                                const months = index + 1

                                return (
                                    <option key={months} value={months}>
                                        {months === 1
                                            ? '1 month'
                                            : `${months} months`}
                                    </option>
                                )
                            })}
                        </>
                    )}
                </select>
            </label>

            <div className='planned-cost'>
                <span>Planned Cost</span>

                <h3>
                    {plannedCost !== null
                        ? `€${plannedCost.toFixed(2)}`
                        : 'Not set'}
                </h3>
            </div>

            {error && (
                <p className='subscription-form-error' role='alert'>
                    {error}
                </p>
            )}

            <button type='submit' disabled={saving}>
                {saving
                    ? 'Saving...'
                    : subscription
                        ? 'Save Changes'
                        : 'Add Subscription'}
            </button>

        </form>
    )
}

export default SubscriptionForm