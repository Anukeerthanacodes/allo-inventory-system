"use client";

import { useEffect, useState } from "react";

export default function ReservationPage(
    { params }: { params: Promise<{ id: string }> }
) {

    const [timeLeft, setTimeLeft] =
        useState(600);

    const [id, setId] =
        useState("");

    useEffect(() => {

        async function init() {

            const p = await params;

            setId(p.id);

        }

        init();

    }, [params]);

    useEffect(() => {

        const timer =
            setInterval(() => {

                setTimeLeft(
                    prev => prev > 0
                        ? prev - 1
                        : 0
                )

            }, 1000);

        return () => clearInterval(
            timer
        );

    }, []);

    async function confirm() {

        await fetch(

            `/api/reservations/${id}/confirm`,

            {
                method: "POST"
            }

        );

        alert(
            "Purchase confirmed"
        );

        window.location.href = "/";

    }

    async function cancel() {

        await fetch(

            `/api/reservations/${id}/release`,

            {
                method: "POST"
            }

        );

        alert(
            "Reservation cancelled"
        );

        window.location.href = "/";

    }

    return (

        <div className="p-10">

            <h1
                className="text-3xl font-bold"
            >

                Checkout

            </h1>

            <p
                className="mt-4"
            >

                Reservation:

                {id}

            </p>

            <p>

                Time left:

                {Math.floor(timeLeft / 60)}:

                {String(
                    timeLeft % 60
                ).padStart(2, "0")}

            </p>

            <button

                onClick={confirm}

                className="
bg-green-500
text-white
px-4
py-2
rounded
mr-2
mt-4
"

            >

                Confirm Purchase

            </button>

            <button

                onClick={cancel}

                className="
bg-red-500
text-white
px-4
py-2
rounded
"

            >

                Cancel

            </button>

        </div>

    )

}