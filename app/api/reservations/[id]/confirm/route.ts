import { prisma } from "@/lib/prisma";

export async function POST(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {

    const { id } = await params;

    const reservation =
        await prisma.reservation.findUnique({
            where: { id }
        });

    if (!reservation) {
        return new Response(
            "Not found",
            { status: 404 }
        );
    }

    if (reservation.expiresAt < new Date()) {
        return new Response(
            "Reservation expired",
            { status: 410 }
        );
    }

    await prisma.$transaction(async (tx) => {

        await tx.reservation.update({
            where: { id },
            data: {
                status: "CONFIRMED"
            }
        });

        await tx.inventory.update({

            where: {
                productId_warehouseId: {
                    productId: reservation.productId,
                    warehouseId: reservation.warehouseId
                }
            },

            data: {
                reservedStock: {
                    decrement: reservation.quantity
                },
                totalStock: {
                    decrement: reservation.quantity
                }
            }

        });

    });

    return Response.json({
        success: true
    });

}