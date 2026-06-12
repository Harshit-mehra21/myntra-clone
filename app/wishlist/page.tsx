"use client";

import ProductCard from "@/components/ProductCard";

import { useWishlistStore }
from "@/store/wishlistStore";

export default function WishlistPage() {

  const wishlist =
    useWishlistStore(
      (state) => state.wishlist
    );

  return (
    <div className="min-h-screen p-10">

      <h1 className="text-5xl font-bold mb-10">
        Wishlist
      </h1>

      {wishlist.length === 0 ? (

        <p>No wishlist items</p>

      ) : (

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

          {wishlist.map((product) => (

            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              price={product.price}
              image={product.image}
            />

          ))}

        </div>

      )}

    </div>
  );
}