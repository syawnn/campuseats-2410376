import { useState } from 'react'
import { Loading } from '../components/Status.jsx'
import MenuManager from '../components/MenuManager.jsx'
import VendorOrders from '../components/VendorOrders.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { useSubscription } from '../hooks/useSubscription.js'
import { setVendorOpen, subscribeToMyVendor } from '../services/vendors.js'

function DashboardPage() {
  const { user } = useAuth()
  const { data: vendor, loading, error } = useSubscription(
    subscribeToMyVendor,
    [user?.uid],
  )
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState('')

  async function handleOpenChange(event) {
    const isOpen = event.target.checked
    setSaveError('')
    setSaving(true)

    try {
      await setVendorOpen(vendor.id, isOpen)
    } catch (err) {
      setSaveError(`Could not change opening status: ${err.message}`)
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <Loading />
  if (error) return <p role="alert">{error}</p>
  if (!vendor) return <p>No café is linked to this vendor account.</p>

  return (
  <section className="vendor-dashboard">
    <div className="dashboard-heading">
      <h2 className="section-title">{vendor.name} dashboard</h2>

      <label className="dashboard-toggle">
        <input
          type="checkbox"
          checked={vendor.isOpen === true}
          disabled={saving}
          onChange={handleOpenChange}
        />
        Open now
      </label>
    </div>

    {saveError && <p className="field-error" role="alert">{saveError}</p>}

    <VendorOrders ownerUid={user.uid} />
    <MenuManager vendorId={vendor.id} />
  </section>
)
}

export default DashboardPage