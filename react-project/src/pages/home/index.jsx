import { useEffect, useState } from 'react'
import './style.css'
import api from '../../services/api'
import Sidebar from '../../components/sidebar'
import Topbar from '../../components/topbar'
import SubscriptionTable from '../../components/subscriptionTable'
import SubscriptionForm from '../../components/subscriptionForm'
import Footer from '../../components/footer'
import Dashboard from '../dashboard'
import { getMonthlyCost } from '../../utils/subscriptionCosts'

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
  const [activePage, setActivePage] = useState('dashboard')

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

  async function createSubscription(subscriptionData) {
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

    await getSubscriptions().catch(handleSubscriptionError)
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
    (acc, subscription) => acc + getMonthlyCost(subscription),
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

  function handleAddSubscription() {
    setEditingSubscription(null)
    setActivePage('subscriptions')
    setShowForm(true)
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
          onAddSubscription={handleAddSubscription}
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
            <SubscriptionForm
              key={editingSubscription?.id || 'new'}
              subscription={editingSubscription}
              onSave={createSubscription}
            />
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