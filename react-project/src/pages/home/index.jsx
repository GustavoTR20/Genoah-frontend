import { useEffect, useState, useRef } from 'react'
import './style.css'
import api from '../../services/api'
import Sidebar from '../../components/sidebar'
import Topbar from '../../components/topbar'
import SubscriptionTable from '../../components/subscriptionTable'
import Footer from '../../components/footer'
import Dashboard from '../dashboard'

function handleSubscriptionError(error) {
  if (error.response?.status !== 401) {
    console.error('Unable to complete subscription request')
  }
}

function Home({ user, onLogout }) {
  const [subscriptions, setSubscriptions] = useState([])
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [editingSubscription, setEditingSubscription] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [activePage, setActivePage] = useState('subscriptions')

  const inputServiceName = useRef()
  const inputMonthlyPrice = useRef()
  const inputAccountEmail = useRef()
  const inputCategory = useRef()
  const inputStatus = useRef()

  async function getSubscriptions() {
    const subscriptionsFromApi = await api.get('/subscriptions')

    setSubscriptions(subscriptionsFromApi.data)
  }

  function editSubscription(subscription) {
    setEditingSubscription(subscription)
    setShowForm(true)
  }

  function handleShowForm(value) {
    setEditingSubscription(null)
    setShowForm(value)
  }

  async function createSubscription() {
    const subscriptionData = {
      serviceName: inputServiceName.current.value,
      monthlyPrice: inputMonthlyPrice.current.value,
      accountEmail: inputAccountEmail.current.value,
      category: inputCategory.current.value,
      status: inputStatus.current.value
    }

    if (editingSubscription) {
      await api.put(
        `/subscriptions/${editingSubscription.id}`,
        subscriptionData
      )
    } else {
      await api.post('/subscriptions', subscriptionData)
    }

    setEditingSubscription(null)
    setShowForm(false)

    await getSubscriptions()
  }

  async function deleteSubscription(id) {
    await api.delete(`/subscriptions/${id}`)

    await getSubscriptions()
  }

  useEffect(() => {
    async function loadSubscriptions() {
      const subscriptionsFromApi = await api.get('/subscriptions')

      setSubscriptions(subscriptionsFromApi.data)
    }

    loadSubscriptions().catch(handleSubscriptionError)
  }, [])

  const activeSubscriptionsList = subscriptions.filter(
    (subscription) => subscription.status === 'Active'
  )

  const totalMonthlyCost = activeSubscriptionsList.reduce(
    (acc, subscription) =>
      acc + Number(subscription.monthlyPrice),
    0
  )

  const annualCost = totalMonthlyCost * 12

  const activeSubscriptions = subscriptions.length

  const filteredSubscriptions = subscriptions.filter(
    (subscription) => {
      const matchesSearch = subscription.serviceName
        .toLowerCase()
        .includes(search.toLowerCase())

      const matchesStatus =
        statusFilter === 'All'
          ? true
          : subscription.status === statusFilter

      return matchesSearch && matchesStatus
    }
  )

  function handleNavigation(page) {
    if (page === activePage) return

    setShowForm(false)
    setEditingSubscription(null)
    setActivePage(page)
  }

  return (
    <div className='app-layout'>
      <Sidebar
        user={user}
        onLogout={onLogout}
        activePage={activePage}
        onNavigate={handleNavigation}
      />

      {activePage === 'dashboard' ? (
        <Dashboard
          subscriptions={subscriptions}
          totalMonthlyCost={totalMonthlyCost}
          annualCost={annualCost}
        />
      ) : (
        <main className='container'>
          <Topbar
            showForm={showForm}
            setShowForm={handleShowForm}
          />

          <input
            className='search-input'
            placeholder='Search subscriptions...'
            type='text'
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          {showForm && (
            <form key={editingSubscription?.id || 'new'}>
              <input
                placeholder='Service Name'
                name='serviceName'
                type='text'
                ref={inputServiceName}
                defaultValue={editingSubscription?.serviceName || ''}
              />

              <input
                placeholder='Monthly Price'
                name='monthlyPrice'
                type='number'
                ref={inputMonthlyPrice}
                defaultValue={editingSubscription?.monthlyPrice ?? ''}
              />

              <input
                placeholder='Account Email'
                name='accountEmail'
                type='email'
                ref={inputAccountEmail}
                defaultValue={editingSubscription?.accountEmail || ''}
              />

              <select
                ref={inputCategory}
                defaultValue={editingSubscription?.category || ''}
              >
                <option value='' disabled>Select Category</option>
                <option value='Streaming'>Streaming</option>
                <option value='Music'>Music</option>
                <option value='Cloud'>Cloud</option>
                <option value='Fitness'>Fitness</option>
                <option value='Software'>Software</option>
                <option value='Education'>Education</option>
              </select>

              <select
                ref={inputStatus}
                defaultValue={editingSubscription?.status || ''}
              >
                <option value='' disabled>Select Status</option>
                <option value='Active'>Active</option>
                <option value='Paused'>Paused</option>
                <option value='Cancelled'>Cancelled</option>
              </select>

              <button
                type='button'
                onClick={() =>
                  createSubscription().catch(handleSubscriptionError)
                }
              >
                {editingSubscription
                  ? 'Save Changes'
                  : 'Add Subscription'}
              </button>
            </form>
          )}

          <SubscriptionTable
            filteredSubscriptions={filteredSubscriptions}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            editSubscription={editSubscription}
            deleteSubscription={(id) =>
              deleteSubscription(id).catch(handleSubscriptionError)
            }
          />

          <Footer
            totalMonthlyCost={totalMonthlyCost}
            activeSubscriptions={activeSubscriptions}
            annualCost={annualCost}
          />
        </main>
      )}
    </div>
  )
}

export default Home