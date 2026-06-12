"use client";

import Link from "next/link";

import {
  useAuthState,
} from "react-firebase-hooks/auth";

import {
  auth,
} from "@/lib/firebase";

import {
  useWishlistStore,
} from "@/store/wishlistStore";

import {
  useCartStore,
} from "@/store/cartStore";

import {
  User,
  ShoppingBag,
  Heart,
  Package,
} from "lucide-react";

export default function ProfilePage() {

  const [user] =
    useAuthState(auth);

  const wishlist =
    useWishlistStore(
      (state) =>
        state.wishlist
    );

  const cart =
    useCartStore(
      (state) =>
        state.cart
    );

  if (!user) {

    return (

      <div className="min-h-screen flex items-center justify-center bg-gray-100">

        <div className="bg-white p-10 rounded-2xl shadow-xl text-center">

          <h1 className="text-3xl font-bold mb-4">

            Please Login

          </h1>

          <Link href="/login">

            <button className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-lg font-semibold">

              Go To Login

            </button>

          </Link>

        </div>

      </div>

    );
  }

  return (

    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <div className="bg-white rounded-2xl shadow-xl p-8 flex items-center gap-6">

          <div className="w-24 h-24 rounded-full bg-pink-500 text-white flex items-center justify-center">

            <User size={50} />

          </div>

          <div>

            <h1 className="text-4xl font-bold">

              My Profile

            </h1>

            <p className="text-gray-600 mt-2 text-lg">

              {user.email}

            </p>

          </div>

        </div>

        {/* CARDS */}
        <div className="grid md:grid-cols-3 gap-8 mt-10">

          {/* CART */}
          <div className="bg-white rounded-2xl shadow-xl p-8">

            <div className="flex items-center gap-4 mb-6">

              <ShoppingBag
                className="text-pink-500"
                size={35}
              />

              <h2 className="text-2xl font-bold">

                Cart

              </h2>

            </div>

            <p className="text-5xl font-bold">

              {cart.length}

            </p>

            <p className="text-gray-500 mt-2">

              Items in cart

            </p>

            <Link href="/cart">

              <button className="mt-6 w-full bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-lg font-semibold">

                View Cart

              </button>

            </Link>

          </div>

          {/* WISHLIST */}
          <div className="bg-white rounded-2xl shadow-xl p-8">

            <div className="flex items-center gap-4 mb-6">

              <Heart
                className="text-pink-500"
                size={35}
              />

              <h2 className="text-2xl font-bold">

                Wishlist

              </h2>

            </div>

            <p className="text-5xl font-bold">

              {wishlist.length}

            </p>

            <p className="text-gray-500 mt-2">

              Saved products

            </p>

            <Link href="/wishlist">

              <button className="mt-6 w-full bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-lg font-semibold">

                View Wishlist

              </button>

            </Link>

          </div>

          {/* ORDERS */}
          <div className="bg-white rounded-2xl shadow-xl p-8">

            <div className="flex items-center gap-4 mb-6">

              <Package
                className="text-pink-500"
                size={35}
              />

              <h2 className="text-2xl font-bold">

                Orders

              </h2>

            </div>

            <p className="text-5xl font-bold">

              0

            </p>

            <p className="text-gray-500 mt-2">

              Total orders

            </p>

            <Link href="/orders">

              <button className="mt-6 w-full bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-lg font-semibold">

                View Orders

              </button>

            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}