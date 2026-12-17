import { useEffect, useState } from 'react'

import { Loading } from './Status.jsx'
import { useSubscription } from '../hooks/useSubscription.js'
import {
  addMenuItem,
  deleteMenuItem,
  setItemAvailable,

  subscribeToMenu,
} from '../services/vendors.js'

const EMPTY_FORM = {
  name: '',
  description: '',
  price: '',
  category: '',
 
}

const FIELDS = [
  { name: 'name', label: 'Name', type: 'text' },
  { name: 'description', label: 'Description', type: 'text' },
  { name: 'price', label: 'Price (RM)', type: 'number' },
  { name: 'category', label: 'Category', type: 'text' },
]



function MenuManager({ vendorId }) {
  const { data: menu, loading, error } = useSubscription(
    subscribeToMenu,
    [vendorId],
    [],
  )
  const [values, setValues] = useState(EMPTY_FORM)
  const [saving, setSaving] = useState(false)
  const [actionError, setActionError] = useState('')
  const [photoPreview, setPhotoPreview] = useState('')

  useEffect(() => {
    return () => {
      if (photoPreview) URL.revokeObjectURL(photoPreview)
    }
  }, [photoPreview])

  async function saveChange(action) {
    setActionError('')
    setSaving(true)

    try {
      await action()
    } catch (err) {
      setActionError(err.message)
    } finally {
      setSaving(false)
    }
  }

  function handleChange(event) {
    const { name, value } = event.target
    setValues((previous) => ({ ...previous, [name]: value }))
  }

  function handlePhotoChange(event) {
    const file = event.target.files?.[0]
    setPhotoPreview(file ? URL.createObjectURL(file) : '')
  }

  function handleSubmit(event) {
    event.preventDefault()

    const name = values.name.trim()
    const price = Number(values.price)

    if (!name || !Number.isFinite(price) || price <= 0) {
      setActionError('Enter an item name and a price greater than RM 0.')
      return
    }

    const form = event.currentTarget

    void saveChange(async () => {
      await addMenuItem(vendorId, {
        ...values,
        name,
        price,
        description: values.description.trim(),
        category: values.category.trim(),
      })
      form.reset()
      setValues(EMPTY_FORM)
      setPhotoPreview('')
    })
  }

  if (loading) return <Loading />
  if (error) return <p role="alert">{error}</p>

  return (
    <div className="dashboard-menu-grid">
      <section className="card dashboard-menu">
        <h3>Menu</h3>

        {actionError && (
          <p className="field-error" role="alert">{actionError}</p>
        )}
        {menu.length === 0 && <p className="muted">No menu items yet.</p>}

        <ul className="dashboard-menu-list">
          {menu.map((item) => (
            <li key={item.id} className="dashboard-menu-item">
              <div className="dashboard-item-row">
                <div>
                  <strong>{item.name}</strong>
                  <div className="muted">
                    RM {Number(item.price).toFixed(2)}
                  </div>
                </div>

                <div className="dashboard-item-actions">
                  <label className="dashboard-toggle">
                    <input
                      type="checkbox"
                      checked={item.available === true}
                      disabled={saving}
                      onChange={(event) => {
                        const available = event.target.checked
                        saveChange(() =>
                          setItemAvailable(vendorId, item.id, available)
                        )
                      }}
                    />
                    Available
                  </label>

                  <button
                    type="button"
                    className="dashboard-delete"
                    disabled={saving}
                    onClick={() =>
                      saveChange(() => deleteMenuItem(vendorId, item.id))
                    }
                  >
                    Delete
                  </button>
                </div>
              </div>

              
            </li>
          ))}
        </ul>
      </section>

      <form className="card dashboard-add-form" onSubmit={handleSubmit}>
        <h3>Add an item</h3>

        {FIELDS.map(({ name, label, type }) => (
          <label className="dashboard-field" key={name}>
            {label}
            <input
              id={`menu-${name}`}
              name={name}
              type={type}
              min={type === 'number' ? '0.01' : undefined}
              step={type === 'number' ? '0.01' : undefined}
              required={name === 'name' || name === 'price'}
              value={values[name]}
              onChange={handleChange}
            />
          </label>
        ))}

        <label className="dashboard-field">
          Photo (optional)
          <input
            type="file"
            accept="image/*"
            disabled={saving}
            onChange={handlePhotoChange}
          />
        </label>

        {photoPreview && (
          <img src={photoPreview} alt="Selected menu photo" width="140" />
        )}

        

        <button type="submit" className="btn" disabled={saving}>
          Add item
        </button>
      </form>
    </div>
  )
}

export default MenuManager