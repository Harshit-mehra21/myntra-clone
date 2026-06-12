"use client";

import { useEffect, useState }
from "react";

import Navbar
from "@/components/Navbar";

import jsPDF
from "jspdf";

import useThemeConfig from "@/hooks/useThemeConfig";
import {
  collection,
  getDocs,
  orderBy,
  query,
} from "firebase/firestore";

import {
  db,
} from "@/lib/firebase";

type Order = {

  invoiceId: string;

  paymentMode:
string;

status:
string;

paymentId:
string;

createdAt:
any;

  id: string;

  customer: string;

  address: string;

  total: number;

  cart: {

    id: number;

    name: string;

    image: string;

    price: number;

    quantity?: number;

  }[];
};

export default function OrdersPage() {

  const themeConfig = useThemeConfig();

  const [orders,
    setOrders] =
      useState<Order[]>(
        []
      );

  // FETCH ORDERS
  useEffect(() => {

    const fetchOrders =
      async () => {

        try {

          const q = query(
            collection(
              db,
              "orders"
            ),
            orderBy(
              "createdAt",
              "desc"
            )
          );

          const snapshot =
            await getDocs(
              q
            );

          const fetchedOrders =
            snapshot.docs.map(
              (doc) => ({

                id: doc.id,

                ...doc.data(),
              })
            ) as Order[];

          setOrders(
            fetchedOrders
          );

        } catch (
          error
        ) {

          console.log(
            error
          );
        }
      };

    fetchOrders();

  }, []);

  // DOWNLOAD PDF
  const downloadInvoice =
    (
      order: Order
    ) => {
const invoiceId =
  `INV-${order.id.slice(0,8)}`;
  
      const doc =
        new jsPDF();

      // doc.text(
      //   "MYNTRA INVOICE",
      //   20,
      //   20
      // );

      doc.text(
  "MYNTRA INVOICE",
  20,
  20
);

doc.text(
  `Invoice ID: ${order.invoiceId}`,
  20,
  35
);

doc.text(
  `Transaction ID: ${order.paymentId}`,
  20,
  50
);

doc.text(
  `Generated: ${new Date().toLocaleString()}`,
  20,
  65
);
      doc.text(
        `Customer: ${order.customer}`,
        20,
        40
      );

      doc.text(
        `Address: ${order.address}`,
        20,
        60
      );

      doc.text(
        `Total: ₹${order.total}`,
        20,
        80
      );

      let y = 110;

      order.cart.forEach(
        (item) => {

          doc.text(

            `${item.name} x ${item.quantity}`,

            20,

            y
          );

          y += 20;
        }
      );

      doc.save(
        `invoice-${order.id}.pdf`
      );
    };

  return (

    <div className="min-h-screen bg-gray-100 dark:bg-black">

      <Navbar />

      <div className="max-w-6xl mx-auto p-8">

        <h1 className="text-5xl font-bold mb-10">

          My Orders

        </h1>

        {/* EMPTY */}
        {orders.length === 0 && (

          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-10 text-center">

            <h2 className="text-3xl font-bold">

              No Orders Yet

            </h2>

          </div>

        )}

        {/* ORDERS */}
        <div className="space-y-8">

          {orders.map(
            (
              order
            ) => (

              <div
                key={order.id}
className={`${themeConfig.card} rounded-2xl shadow-xl p-8`}              >

                {/* TOP */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

                  <div>

                    <h2 className="text-2xl font-bold">

                      {order.customer}

                    </h2>

                    <p>

  Transaction ID:

  {order.paymentId}

</p>

<p>
  Invoice ID:
  {order.invoiceId}
</p>
<p>

  Payment Mode:

  {order.paymentMode}

</p>

<p>

  Status:

  {order.status}

</p>

<p>

  Date:

  {
    order.createdAt
      ?.toDate?.()
      ?.toLocaleString()
  }

</p>

                    <p className="text-gray-500 mt-2">

                      {order.address}

                    </p>

                    <p className="text-pink-500 text-2xl font-bold mt-4">

                      ₹{order.total}

                    </p>

                  </div>

                  <button
                    onClick={() =>
                      downloadInvoice(
                        order
                      )
                    }
                    className="bg-black text-white px-6 py-3 rounded-xl"
                  >

                    Download Invoice

                  </button>

                </div>

                {/* PRODUCTS */}
                <div className="mt-8 space-y-5">

                  {order.cart.map(
                    (
                      item
                    ) => (

                      <div
                        key={item.id}
                        className="flex items-center gap-5 border-b pb-5"
                      >

                        <img
                          src={
                            item.image
                          }
                          alt={
                            item.name
                          }
                          className="w-24 h-24 object-cover rounded-xl"
                        />

                        <div>

                          <h3 className="text-xl font-bold">

                            {item.name}

                          </h3>

                          <p className="text-gray-500">

                            Quantity:
                            {" "}
                            {
                              item.quantity
                            }

                          </p>

                          <p className="text-pink-500 font-bold mt-2">

                            ₹
                            {item.price}

                          </p>

                        </div>

                      </div>

                    )
                  )}

                </div>

              </div>

            )
          )}

        </div>

      </div>

    </div>
  );
}