"use client";

import { useEffect, useState } from "react";

export default function Home() {

  const [products, setProducts] =
    useState<any[]>([]);

  async function loadProducts() {

    const res =
      await fetch("/api/products");

    const data =
      await res.json();

    setProducts(data);
  }

  async function reserve(
    productId: string,
    warehouseId: string
  ) {

    try {

      const res =
        await fetch(
          "/api/reservations",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json"
            },

            body: JSON.stringify({

              productId,
              warehouseId,
              quantity: 1

            })
          });

      const data =
        await res.json();

      if (!res.ok) {

        alert(
          data.error
        );

        return;
      }

      window.location.href =
        `/reservation/${data.id}`;

    }
    catch {

      alert(
        "Something went wrong"
      );
    }
  }

  useEffect(() => {

    loadProducts();

  }, []);

  return (

    <div className="p-10">

      <h1
        className="text-3xl font-bold mb-6"
      >
        Inventory
      </h1>

      <div className="space-y-4">

        {
          products.map((item, index) => (

            <div
              key={index}

              className="
border
rounded
p-4
"
            >

              <h2
                className="font-bold"
              >

                {item.product}

              </h2>

              <p>

                Warehouse:
                {item.warehouse}

              </p>

              <p>

                Available:
                {item.available}

              </p>

              <button

                onClick={() => reserve(
                  item.productId,
                  item.warehouseId
                )}

                className="
bg-blue-500
text-white
px-4
py-2
rounded
mt-2
"

              >

                Reserve

              </button>

            </div>

          ))
        }

      </div>

    </div>

  );
}