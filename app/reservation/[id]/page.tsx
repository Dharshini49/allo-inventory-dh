'use client'

import { useParams, useRouter } from 'next/navigation'

export default function CheckoutPage() {
  const params = useParams()
  const router = useRouter()

  const id = params.id

  async function confirmReservation() {
    await fetch(
      `/api/reservations/${id}/confirm`,
      {
        method: 'POST'
      }
    )

    alert('Purchase confirmed')
  }

  async function cancelReservation() {
    await fetch(
      `/api/reservations/${id}/release`,
      {
        method: 'POST'
      }
    )

    alert('Reservation cancelled')

    router.push('/')
  }

  return (
    <div style={{ padding: 40 }}>
      <h1>Checkout</h1>

      <p>Reservation: {id}</p>

      <div
        style={{
          display: 'flex',
          gap: 10
        }}
      >
        <button
          onClick={confirmReservation}
          style={{
            background: 'green',
            color: 'white',
            padding: '10px 20px'
          }}
        >
          Confirm Purchase
        </button>

        <button
          onClick={cancelReservation}
          style={{
            background: 'red',
            color: 'white',
            padding: '10px 20px'
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  )
}