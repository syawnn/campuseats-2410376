import { useState } from 'react'
import { Loading } from '../components/Status.jsx'
import { useSubscription } from '../hooks/useSubscription.js'
import {
  approveVendor,
  subscribeToPendingVendors,
} from '../services/vendors.js'

function AdminPage() {
  const { data: pending, loading, error } = useSubscription(
    subscribeToPendingVendors,
    [],
    [],
  )
  const [message, setMessage] = useState('')
  const [approving, setApproving] = useState(false)

  async function handleApprove(vendor) {
    setMessage('')
    setApproving(true)

    try {
      await approveVendor(vendor)
      setMessage(`${vendor.name} was approved.`)
    } catch (err) {
      setMessage(`Could not approve ${vendor.name}: ${err.message}`)
    } finally {
      setApproving(false)
    }
  }

  if (loading) return <Loading />
  if (error) return <p role="alert">{error}</p>

  return (
    <section>
      <h2>Pending vendor applications</h2>

      {message && <p role="status">{message}</p>}
      {pending.length === 0 && <p>No pending applications.</p>}

      {pending.map((vendor) => (
        <article key={vendor.id} className="card">
          <h3>{vendor.name}</h3>
          <p>{vendor.location} · {vendor.openHours}</p>
          <button
            type="button"
            className="btn"
            disabled={approving}
            onClick={() => handleApprove(vendor)}
          >
            Approve
          </button>
        </article>
      ))}
    </section>
  )
}

export default AdminPage