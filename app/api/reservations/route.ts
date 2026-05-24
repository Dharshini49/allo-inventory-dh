import { prisma } from '@/lib/prisma'

export async function POST(req: Request) {
  const body = await req.json()

  const {
    productId,
    warehouseId,
    quantity
  } = body

  try {
    const inventory =
      await prisma.inventory.findFirst({
        where: {
          productId,
          warehouseId
        }
      })

    if (!inventory) {
      throw new Error('NOT_FOUND')
    }

    const available =
      inventory.totalStock -
      inventory.reservedStock

    if (available < quantity) {
      throw new Error('NO_STOCK')
    }

    await prisma.inventory.update({
      where: {
        id: inventory.id
      },
      data: {
        reservedStock: {
          increment: quantity
        }
      }
    })

    const reservation =
      await prisma.reservation.create({
        data: {
          productId,
          warehouseId,
          quantity,
          status: 'PENDING',
          expiresAt: new Date(
            Date.now() + 10 * 60 * 1000
          )
        }
      })

    return Response.json(reservation)

  } catch (error) {
    console.error(error)

    return Response.json(
      {
        error: String(error)
      },
      {
        status: 409
      }
    )
  }
}