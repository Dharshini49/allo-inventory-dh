import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {

  const chennai = await prisma.warehouse.create({
    data: {
      name: 'Chennai'
    }
  })

  const bangalore = await prisma.warehouse.create({
    data: {
      name: 'Bangalore'
    }
  })

  const iphone = await prisma.product.create({
    data: {
      name: 'iPhone 16'
    }
  })

  const samsung = await prisma.product.create({
    data: {
      name: 'Samsung S25'
    }
  })

  await prisma.inventory.createMany({
    data: [
      {
        productId: iphone.id,
        warehouseId: chennai.id,
        totalStock: 5
      },
      {
        productId: iphone.id,
        warehouseId: bangalore.id,
        totalStock: 3
      },
      {
        productId: samsung.id,
        warehouseId: chennai.id,
        totalStock: 10
      }
    ]
  })
}

main()
  .then(() => {
    console.log("Seed completed")
  })
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect()
  })