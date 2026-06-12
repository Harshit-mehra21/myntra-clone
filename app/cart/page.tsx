"use client";

import { useEffect } from "react";
import Navbar from "@/components/Navbar";

import {
  updateCartQuantity
}
from "@/lib/cartTransaction";

import toast from "react-hot-toast";

import { useRouter } from "next/navigation";

import { useCartStore } from "@/store/cartStore";

import {
  getCartFromFirestore
}
from "@/lib/cartSync";

import {
  saveCartToFirestore
}
from "@/lib/cartSync";

export default function CartPage() {

  const router =
    useRouter();

  // CART
  const cart =
    useCartStore(
      (state) => state.cart
    );

  const removeFromCart =
    useCartStore(
      (state) =>
        state.removeFromCart
    );

  const increaseQuantity =
    useCartStore(
      (state) =>
        state.increaseQuantity
    );

  const decreaseQuantity =
    useCartStore(
      (state) =>
        state.decreaseQuantity
    );

    const savedItems =
  useCartStore(
    (state) =>
      state.savedItems
  );

const saveForLater =
  useCartStore(
    (state) =>
      state.saveForLater
  );

const moveToCart =
  useCartStore(
    (state) =>
      state.moveToCart
  );


  const setCart =
  useCartStore(
    (state) =>
      state.setCart
  );

const setSavedItems =
  useCartStore(
    (state) =>
      state.setSavedItems
  );


  useEffect(() => {

  const loadCart =
    async () => {

      const data =
        await getCartFromFirestore(
          "demo-user"
        );

      setCart(
        data.cart || []
      );

      setSavedItems(
        data.savedItems || []
      );
    };

  loadCart();

}, []);


useEffect(() => {

  saveCartToFirestore(
    "demo-user",
    cart,
    savedItems
  );

}, [
  cart,
  savedItems
]);
  // TOTAL
  const total =
    cart.reduce(
      (acc, item) =>
        acc +
        item.price *
          (item.quantity || 1),
      0
    );

  return (

    <div className="min-h-screen bg-gray-100 dark:bg-black transition">

      <Navbar />

      <div className="max-w-7xl mx-auto p-8">

        <h1 className="text-5xl font-bold mb-10">

          Shopping Cart

        </h1>

        {/* EMPTY */}
        {cart.length === 0 && (

          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-10 text-center">

            <h2 className="text-3xl font-bold">

              Your Cart is Empty

            </h2>

          </div>

        )}

        {/* ITEMS */}
        <div className="space-y-8">

          {cart.map(
            (
              item,
              index
            ) => (

              <div
                key={index}
                className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-6 flex flex-col md:flex-row items-center justify-between gap-6"
              >

                {/* LEFT */}
                <div className="flex items-center gap-6">

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-32 h-32 object-cover rounded-xl"
                  />

                  <div>

                    <h2 className="text-2xl font-bold">

                      {item.name}

                    </h2>

                    <p className="text-pink-500 text-xl font-bold mt-3">

                      ₹{item.price}

                    </p>

                  </div>

                </div>

                {/* RIGHT */}
                <div className="flex flex-col items-center gap-4">

                  {/* QUANTITY */}
                  <div className="flex items-center gap-4">

                    <button
                     onClick={async () => {

  decreaseQuantity(
    item.id
  );

  await updateCartQuantity(
    "demo-user",
    String(item.id),
    -1
  );
}}
                      className="bg-gray-200 dark:bg-gray-700 px-4 py-2 rounded-lg text-xl"
                    >

                      -

                    </button>

                    <span className="text-xl font-bold">

                      {
                        item.quantity || 1
                      }

                    </span>

                    <button
                     onClick={async () => {

  increaseQuantity(
    item.id
  );

  await updateCartQuantity(
    "demo-user",
    String(item.id),
    1
  );
}}
                      className="bg-gray-200 dark:bg-gray-700 px-4 py-2 rounded-lg text-xl"
                    >

                      +

                    </button>

                  </div>

                  {/* REMOVE */}
                  <button
                    onClick={() => {

                      removeFromCart(
                        item.id
                      );

                      toast.success(
                        "Removed from cart"
                      );
                    }}
                    className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg"
                  >

                    Remove

                  </button>

                  <button
  onClick={() =>
    saveForLater(item)
  }
  className="bg-yellow-500 text-white px-5 py-2 rounded-lg"
>

  Save For Later

</button>
                </div>

              </div>

            )
          )}

        </div>
{savedItems.length > 0 && (

<div className="mt-10">

  <h2 className="text-3xl font-bold mb-6">

    Saved For Later

  </h2>

  <div className="space-y-6">

    {savedItems.map(
      (item) => (

        <div
          key={item.id}
          className="bg-white rounded-2xl shadow-xl p-6 flex justify-between items-center"
        >

          <div>

            <h3 className="text-xl font-bold">

              {item.name}

            </h3>

            <p>

              ₹{item.price}

            </p>

          </div>

          <button
            onClick={() =>
              moveToCart(
                item
              )
            }
            className="bg-green-500 text-white px-4 py-2 rounded"
          >

            Move To Cart

          </button>

        </div>
      )
    )}

  </div>

</div>

)}
        {/* TOTAL */}
        {cart.length > 0 && (

          <div className="mt-10 bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8">

            <div className="flex items-center justify-between">

              <h2 className="text-3xl font-bold">

                Total

              </h2>

              <h2 className="text-4xl font-bold text-pink-500">

                ₹{total}

              </h2>

            </div>

            {/* CHECKOUT */}
            <button
              onClick={() =>
                router.push(
                  "/checkout"
                )
              }
              className="mt-8 w-full bg-pink-500 hover:bg-pink-600 text-white py-4 rounded-xl text-lg font-semibold"
            >

              Proceed To Checkout

            </button>

          </div>

        )}

      </div>

    </div>
  );
}