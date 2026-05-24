import { prisma } from '@/lib/prisma'

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  const reservation =
    await prisma.reservation.findUnique({
      where: { id }
    })

  if (!reservation) {
    return new Response(
      'Reservation not found',
      { status: 404 }
    )
  }

  await prisma.inventory.updateMany({
    where: {
      productId: reservation.productId,
      warehouseId: reservation.warehouseId
    },
    data: {
      reservedStock: {
        decrement: reservation.quantity
      }
    }
  })

  const updated =
    await prisma.reservation.update({
      where: { id },
      data: {
        status: 'RELEASED'
      }
    })

  return Response.json(updated)
}