"use client";

import Link from "next/link";

import toast from "react-hot-toast";

import { Heart } from "lucide-react";

import { useCartStore }
from "@/store/cartStore";

import useThemeConfig from "@/hooks/useThemeConfig";

import {
  useWishlistStore,
} from "@/store/wishlistStore";

type ProductProps = {

  id: string | number;

  name: string;

  price: number;

  image: string;
};

export default function ProductCard({

  id,

  name,

  price,

  image,

}: ProductProps) {

  // CART
  const addToCart =
    useCartStore(
      (state) => state.addToCart
    );

    const themeConfig = useThemeConfig();

    localStorage.setItem(
  "cartReminder",
  Date.now().toString()
);
  // WISHLIST
  const wishlist =
    useWishlistStore(
      (state) => state.wishlist
    );

  const addToWishlist =
    useWishlistStore(
      (state) =>
        state.addToWishlist
    );

  const removeFromWishlist =
    useWishlistStore(
      (state) =>
        state.removeFromWishlist
    );

  // CHECK
  const isWishlisted =
    wishlist.some(
      (item) => item.id === id
    );

  return (

    <Link href={`/product/${id}`}>

<div
  className={`relative ${themeConfig.card} rounded-xl shadow-md overflow-hidden hover:scale-105 hover:shadow-2xl transition duration-300 cursor-pointer`}
>
        {/* HEART */}
        <div className="absolute top-3 right-3 z-10">

          <button
            onClick={(e) => {

              e.preventDefault();

              if (
                isWishlisted
              ) {

                removeFromWishlist(
                  id
                );

                toast.success(
                  "Removed from wishlist"
                );

              } else {

                addToWishlist({
                  id,
                  name,
                  price,
                  image,
                });

                toast.success(
                  "Added to wishlist"
                );
              }
            }}
            className="bg-white p-2 rounded-full shadow-md"
          >

            <Heart
              fill={
                isWishlisted
                  ? "hotpink"
                  : "transparent"
              }
            />

          </button>

        </div>

        {/* IMAGE */}
        <img
          src={image}
          alt={name}
          className="h-72 w-full object-cover"
        />

        {/* CONTENT */}
        <div className="p-4">

          <h2 className="text-xl font-semibold">

            {name}

          </h2>

          <p className="text-pink-500 font-bold mt-2 text-lg">

            ₹{price}

          </p>

          {/* BUTTON */}
          <button
            onClick={(e) => {

              e.preventDefault();

              addToCart({
                id,
                name,
                price,
                image,
              });

              toast.success(
                "Added to cart"
              );
            }}
className={`mt-4 w-full ${themeConfig.button} text-white py-2 rounded-lg font-semibold transition` }         >

            Add to Bag

          </button>

        </div>

      </div>

    </Link>
  );
}