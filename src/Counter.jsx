import { useState } from 'react'

export default function Counter({ max = 5 }) {
  const [count, setCount] = useState(0)
  return (
    <div>
      <p>Count: {count}</p>
      <button disabled={count >= max} onClick={() => setCount(n => n + 1)}>+1</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  )
}
