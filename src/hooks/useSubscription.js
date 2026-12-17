import { useEffect, useState } from 'react'

export function useSubscription(subscribe, deps, initial = null) {
  const [data, setData] = useState(initial)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (deps.some((value) => value == null)) return

    return subscribe(
      ...deps,
      (value) => {
        setData(value)
        setError(null)
        setLoading(false)
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      },
    )
  }, [subscribe, ...deps])

  return { data, loading, error }
}