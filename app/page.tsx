'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Home() {
  const [items, setItems] = useState<any[]>([])
  const router = useRouter()

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(setItems)
  }, [])

  async function reserve(item: any) {
    const res = await fetch('/api/reservations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        productId: item.product.id,
        warehouseId: item.warehouse.id,
        quantity: 1
      })
    })

    const reservation = await res.json()

    router.push(`/reservation/${reservation.id}`)
  }

  return (
    <div style={{ padding: 40 }}>
      <h1>Inventory</h1>

      {items.map(item => (
        <div
          key={item.id}
          style={{
            border: '1px solid white',
            padding: 20,
            marginBottom: 20,
            borderRadius: 10
          }}
        >
          <h2>{item.product.name}</h2>

          <p>Warehouse: {item.warehouse.name}</p>

          <p>
            Available:
            {item.totalStock - item.reservedStock}
          </p>

          <button
            onClick={() => reserve(item)}
            style={{
              background: '#3b82f6',
              color: 'white',
              padding: '10px 20px',
              borderRadius: 6
            }}
          >
            Reserve
          </button>
        </div>
      ))}
    </div>
  )
}