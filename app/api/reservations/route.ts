import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {

    const body = await req.json();

    const {
        productId,
        warehouseId,
        quantity
    } = body;

    try {

        const reservation =
            await prisma.$transaction(async (tx) => {

                const inventory =
                    await tx.$queryRaw<any[]>`

          SELECT *
          FROM "Inventory"

          WHERE
          "productId"=${productId}

          AND

          "warehouseId"=${warehouseId}

          FOR UPDATE

        `;

                const stock = inventory[0];

                if (!stock) {

                    throw new Error(
                        "Not found"
                    );

                }

                const available =

                    stock.totalStock -
                    stock.reservedStock;

                if (
                    available < quantity
                ) {

                    throw new Error(
                        "OUT_OF_STOCK"
                    );

                }

                await tx.inventory.update({

                    where: {
                        id: stock.id
                    },

                    data: {
                        reservedStock: {
                            increment:
                                quantity
                        }
                    }

                });

                return tx.reservation.create({

                    data: {

                        productId,
                        warehouseId,
                        quantity,

                        status: "PENDING",

                        expiresAt:
                            new Date(
                                Date.now()
                                + 10 * 60 * 1000
                            )

                    }

                });

            });

        return Response.json(
            reservation
        );

    }

    catch {

        return Response.json(

            {
                error:
                    "Not enough stock"
            },

            {
                status: 409
            }

        );

    }

}