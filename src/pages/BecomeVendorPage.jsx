import { useState } from 'react'
import { Link } from 'react-router'
import { Loading } from '../components/Status.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { useSubscription } from '../hooks/useSubscription.js'
import { applyAsVendor, subscribeToMyVendor } from '../services/vendors.js'

function BecomeVendorPage() {
  const { user } = useAuth()
  const { data: myVendor, loading, error: loadError } = useSubscription(
    subscribeToMyVendor,
    [user?.uid],
  )
  const [values, setValues] = useState({
    name: '',
    location: '',
    openHours: '',
  })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      await applyAsVendor(user, {
        name: values.name.trim(),
        location: values.location.trim(),
        openHours: values.openHours.trim(),
      })
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  function handleChange(event) {
    const { name, value } = event.target
    setValues((previous) => ({ ...previous, [name]: value }))
  }

  if (loading) return <Loading />
  if (loadError) return <p role="alert">{loadError}</p>

  if (myVendor?.approved) {
    return <p>Approved. Go to your <Link to="/dashboard">dashboard</Link>.</p>
  }

  if (myVendor) {
    return <p>Your application is waiting for an admin.</p>
  }

  const hasEmptyField = Object.values(values).some((value) => !value.trim())

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>Open a shop on CampusEats</h2>

      <label htmlFor="name">Shop name</label>
      <input id="name" name="name" value={values.name}
        onChange={handleChange} required />

      <label htmlFor="location">Location</label>
      <input id="location" name="location" value={values.location}
        onChange={handleChange} required />

      <label htmlFor="openHours">Opening hours</label>
      <input id="openHours" name="openHours" value={values.openHours}
        onChange={handleChange} required />

      {error && <p className="field-error" role="alert">{error}</p>}

      <button type="submit" className="btn" disabled={submitting || hasEmptyField}>
        {submitting ? 'Submitting…' : 'Apply'}
      </button>
    </form>
  )
}

export default BecomeVendorPage