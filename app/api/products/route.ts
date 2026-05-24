import { prisma } from '@/lib/prisma'

export async function GET() {
  const data = await prisma.inventory.findMany({
    include: {
      product: true,
      warehouse: true,
    },
  })

  return Response.json(data)
}