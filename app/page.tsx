"use client";

import {
  useEffect,
  useState,
} from "react";

import Navbar
from "@/components/Navbar";

import ProductCard
from "@/components/ProductCard";

import Filters
from "@/components/Filters";

import {
  collection,
  getDocs,
} from "firebase/firestore";

import {
  db,
} from "@/lib/firebase";

import {
  useSearchStore,
} from "@/store/searchStore";

type Product = {

  id: string;

  name: string;

  price: number;

  image: string;

  category: string;
};

export default function HomePage() {

  // PRODUCTS
  const [products,
    setProducts] =
      useState<Product[]>(
        []
      );

  // FETCH PRODUCTS
  useEffect(() => {

    const fetchProducts =
      async () => {

        try {

          const snapshot =
            await getDocs(
              collection(
                db,
                "products"
              )
            );

          const fetchedProducts =
            snapshot.docs.map(
              (doc) => ({

                id: doc.id,

                ...doc.data(),
              })
            ) as Product[];

          setProducts(
            fetchedProducts
          );

        } catch (
          error
        ) {

          console.log(
            error
          );
        }
      };

    fetchProducts();

  }, []);

  // SEARCH
  const search =
    useSearchStore(
      (state) =>
        state.search
    );

  const category =
    useSearchStore(
      (state) =>
        state.category
    );

  const maxPrice =
    useSearchStore(
      (state) =>
        state.maxPrice
    );

  // FILTER PRODUCTS
  const filteredProducts =
    products.filter(
      (product) => {

        const matchesSearch =

          product.name
            .toLowerCase()
            .includes(
              search.toLowerCase()
            );

        const matchesCategory =

          category === "All"

            ? true

            : product.category ===
              category;

        const matchesPrice =

          product.price <=
          maxPrice;

        return (

          matchesSearch &&
          matchesCategory &&
          matchesPrice
        );
      }
    );

  return (

    <main className="min-h-screen bg-gray-100 dark:bg-black transition">

      <Navbar />

      <div className="max-w-7xl mx-auto p-6 grid lg:grid-cols-4 gap-8">

        {/* SIDEBAR */}
        <div>

          <Filters />

        </div>

        {/* PRODUCTS */}
        <div className="lg:col-span-3">

          <h1 className="text-4xl font-bold mb-8">

            Trending Products

          </h1>

          {/* EMPTY */}
          {
            filteredProducts.length === 0 && (

              <div className="bg-white dark:bg-gray-900 rounded-2xl p-10 shadow-xl text-center">

                <h2 className="text-3xl font-bold">

                  No products found

                </h2>

              </div>

            )
          }

          {/* GRID */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {filteredProducts.map(
              (product) => (

                <ProductCard
                  key={product.id}
                  {...product}
                />

              )
            )}

          </div>

        </div>

      </div>

    </main>
  );
}