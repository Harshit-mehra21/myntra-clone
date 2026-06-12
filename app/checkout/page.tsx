"use client";

import {
  useState,
  useEffect
} from "react";

import Navbar from "@/components/Navbar";

import toast from "react-hot-toast";

import {
  validateCart
} from "@/lib/cartValidation";

import { useRouter } from "next/navigation";

import { collection, addDoc, getDocs,
 query,
 where, }
from "firebase/firestore";

import {
  sendNotification,
} from "@/lib/notifications";

import { db }
from "@/lib/firebase";

import {
  useCartStore,
} from "@/store/cartStore";

import {
  useCouponStore,
} from "@/store/couponStore";

declare global {

  interface Window {

    Razorpay: any;
  }
}

export default function CheckoutPage() {

  const router =
    useRouter();

  // CART
  const cart =
    useCartStore(
      (state) => state.cart
    );

  const clearCart =
    useCartStore(
      (state) =>
        state.clearCart
    );

  // COUPON
  const coupon =
    useCouponStore(
      (state) =>
        state.coupon
    );

  const discount =
    useCouponStore(
      (state) =>
        state.discount
    );

  const applyCoupon =
    useCouponStore(
      (state) =>
        state.applyCoupon
    );

  // FORM
  const [name, setName] =
    useState("");

  const [address, setAddress] =
    useState("");

  const [couponInput,
    setCouponInput] =
      useState("");

  // TOTAL
  const subtotal =
    cart.reduce(
      (
        total,
        item
      ) =>

        total +
        item.price *
        (item.quantity || 1),

      0
    );

  const discountAmount =
    (subtotal * discount) / 100;

  const finalTotal =
    subtotal - discountAmount;

  // ORDER + PAYMENT
  const handleOrder =
    async () => {

      if (
        !name ||
        !address
      ) {

        toast.error(
          "Please fill all fields"
        );

        return;
      }

      if (
        !window.Razorpay
      ) {

        toast.error(
          "Razorpay failed to load"
        );

        return;
      }

      const validation =
  await validateCart(cart);

if (!validation.valid) {

  toast.error(
  validation.message ||
  "Cart validation failed"
);

  return;
}
      try {

        const options = {

          key:
            process.env
              .NEXT_PUBLIC_RAZORPAY_KEY_ID,

          amount:
            finalTotal * 100,

          currency:
            "INR",

          name:
            "MYNTRA",

          description:
            "Order Payment",

          handler:
            async function (
              response: any
            ) {

              try {
const existingOrder =
  await getDocs(
    query(
      collection(
        db,
        "orders"
      ),
      where(
        "paymentId",
        "==",
        response.razorpay_payment_id
      )
    )
  );

if (
  !existingOrder.empty
) {

  toast.error(
    "Duplicate payment detected"
  );

  return;
}

const orderRef =
  await addDoc(
    collection(
      db,
      "orders"
    ),
    {
      customer: name,

      address,

      cart,

      subtotal,

      discount,

      total: finalTotal,

      paymentId:
        response.razorpay_payment_id,

      invoiceId:
        `INV-${Date.now()}`,

      paymentMode:
        "Razorpay",

      status:
        "Success",

      createdAt:
        new Date(),
    }
  );
  await addDoc(
  collection(
    db,
    "auditLogs"
  ),
  {
    event:
      "ORDER_CREATED",

    orderId:
      orderRef.id,

    paymentId:
      response.razorpay_payment_id,

    timestamp:
      new Date(),
  }
);

                toast.success(
                  "Payment Successful!"
                );

                sendNotification(
  "Order Confirmed",
  "Your order was placed successfully."
);

                clearCart();

                router.push(
                  "/orders"
                );

              } catch {

                toast.error(
                  "Order save failed"
                );
              }
            },

          prefill: {

            name,

            email:
              "test@test.com",

            contact:
              "9999999999",
          },

          theme: {

            color:
              "#ec4899",
          },
        };

        const razorpay =
          new window.Razorpay(
            options
          );

        razorpay.open();

      }  catch (error) {

  try {

    await addDoc(
      collection(
        db,
        "auditLogs"
      ),
      {
        event: "PAYMENT_FAILED",
        timestamp: new Date(),
      }
    );

  } catch {}

  toast.error(
    "Payment failed"
  );

}
    };

  return (

    <div className="min-h-screen bg-gray-100">

      <Navbar />

      <div className="max-w-5xl mx-auto p-8 grid md:grid-cols-2 gap-10">

        {/* FORM */}
        <div className="bg-white rounded-2xl shadow-xl p-8">

          <h1 className="text-4xl font-bold mb-8">

            Checkout

          </h1>

          <div className="space-y-5">

            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) =>
                setName(
                  e.target.value
                )
              }
              className="w-full border p-4 rounded-lg"
            />

            <textarea
              placeholder="Address"
              value={address}
              onChange={(e) =>
                setAddress(
                  e.target.value
                )
              }
              className="w-full border p-4 rounded-lg h-32"
            />

            {/* COUPON */}
            <div>

              <h2 className="text-xl font-bold mb-3">

                Apply Coupon

              </h2>

              <div className="flex gap-3">

                <input
                  type="text"
                  placeholder="Enter coupon"
                  value={
                    couponInput
                  }
                  onChange={(e) =>
                    setCouponInput(
                      e.target.value
                    )
                  }
                  className="flex-1 border p-4 rounded-lg"
                />

                <button
                  onClick={() => {

                    applyCoupon(
                      couponInput
                    );

                    if (
                      couponInput ===
                        "MYNTRA10" ||

                      couponInput ===
                        "MYNTRA20"
                    ) {

                      toast.success(
                        "Coupon applied"
                      );

                    } else {

                      toast.error(
                        "Invalid coupon"
                      );
                    }
                  }}
                  className="bg-black text-white px-6 rounded-lg"
                >

                  Apply

                </button>

              </div>

              {coupon && (

                <p className="mt-3 text-green-600 font-semibold">

                  Coupon Applied:
                  {" "}
                  {coupon}

                </p>

              )}

            </div>

            {/* PAYMENT */}
            <button
              onClick={
                handleOrder
              }
              className="w-full bg-pink-500 hover:bg-pink-600 text-white py-4 rounded-lg text-lg font-semibold"
            >

              Pay ₹{finalTotal}

            </button>

          </div>

        </div>

        {/* SUMMARY */}
        <div className="bg-white rounded-2xl shadow-xl p-8 h-fit">

          <h2 className="text-3xl font-bold mb-8">

            Order Summary

          </h2>

          <div className="space-y-4">

            {cart.map(
              (item) => (

                <div
                  key={item.id}
                  className="flex justify-between"
                >

                  <p>

                    {item.name}
                    {" "}
                    ×
                    {" "}
                    {item.quantity}

                  </p>

                  <p>

                    ₹
                    {item.price *
                      (item.quantity || 1)}

                  </p>

                </div>

              )
            )}

          </div>

          <hr className="my-6" />

          <div className="space-y-3 text-lg">

            <div className="flex justify-between">

              <span>
                Subtotal
              </span>

              <span>
                ₹{subtotal}
              </span>

            </div>

            <div className="flex justify-between text-green-600">

              <span>
                Discount
              </span>

              <span>

                -₹
                {discountAmount}

              </span>

            </div>

            <div className="flex justify-between text-2xl font-bold">

              <span>
                Total
              </span>

              <span>
                ₹{finalTotal}
              </span>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}