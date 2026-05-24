import { prisma } from "@/lib/prisma";

export async function GET() {

    const products =
        await prisma.inventory.findMany({
            include: {
                product: true,
                warehouse: true
            }
        });

    const formatted =
        products.map(item => ({

            productId: item.product.id,
            warehouseId: item.warehouse.id,

            product: item.product.name,

            warehouse: item.warehouse.name,

            total: item.totalStock,

            reserved: item.reservedStock,

            available:
                item.totalStock -
                item.reservedStock

        }));

    return Response.json(
        formatted
    );

}