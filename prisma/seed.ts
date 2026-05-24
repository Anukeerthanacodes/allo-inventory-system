import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

async function main() {

    const bangalore =
        await prisma.warehouse.create({
            data: {
                name: "Bangalore"
            }
        })

    const hyderabad =
        await prisma.warehouse.create({
            data: {
                name: "Hyderabad"
            }
        })

    const iphone =
        await prisma.product.create({
            data: {
                name: "iPhone 16"
            }
        })

    const macbook =
        await prisma.product.create({
            data: {
                name: "MacBook Pro"
            }
        })

    await prisma.inventory.createMany({

        data: [

            {
                productId: iphone.id,
                warehouseId: bangalore.id,
                totalStock: 5
            },

            {
                productId: iphone.id,
                warehouseId: hyderabad.id,
                totalStock: 3
            },

            {
                productId: macbook.id,
                warehouseId: bangalore.id,
                totalStock: 2
            }

        ]
    })

    console.log("Seed complete")
}

main()
    .catch(console.error)
    .finally(async () => {
        await prisma.$disconnect()
    })