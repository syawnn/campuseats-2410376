import { useState } from 'react'
import { Loading } from './Status.jsx'
import { useSubscription } from '../hooks/useSubscription.js'
import {
  STATUSES,
  subscribeToVendorOrders,
  updateOrderStatus,
} from '../services/orders.js'

function VendorOrders({ ownerUid }) {
  const { data: orders, loading, error } = useSubscription(
    subscribeToVendorOrders,
    [ownerUid],
    [],
  )
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState('')

  async function handleUpdate(orderId, status) {
    setSaveError('')
    setSaving(true)

    try {
      await updateOrderStatus(orderId, status)
    } catch (err) {
      setSaveError(`Could not update order: ${err.message}`)
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <Loading />
  if (error) return <p role="alert">{error}</p>

  const active = orders.filter((order) => order.status !== 'Collected')

  return (
    <section className="card dashboard-orders">
      <h3>Incoming orders ({active.length})</h3>
      {saveError && <p role="alert">{saveError}</p>}
      {active.length === 0 && <p>No incoming orders yet.</p>}

      <ul className="cart-list">
        {active.map((order) => {
          const statusIndex = STATUSES.indexOf(order.status)
          const next = statusIndex >= 0 ? STATUSES[statusIndex + 1] : null

          return (
            <li key={order.id} className="cart-line">
              <p className="cart-name">
                {order.studentName} · {order.pickupTime}
              </p>
              <p className="muted">
                {order.items.map((item) => `${item.qty}× ${item.name}`).join(', ')}
              </p>
              <p className="tag">{order.status}</p>

              {next && (
                <button
                  type="button"
                  className="btn btn-small"
                  disabled={saving}
                  onClick={() => handleUpdate(order.id, next)}
                >
                  Mark {next}
                </button>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default VendorOrders