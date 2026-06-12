"use client";

import { useEffect, useState } from "react";

import { useAuthState }
from "react-firebase-hooks/auth";

import { auth, db }
from "@/lib/firebase";

// import {
//   collection,
//   getDocs,
// } from "firebase/firestore";

import {
  collection,
  onSnapshot,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";
import Navbar from "@/components/Navbar";

import ProductCard from "@/components/ProductCard";

type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  category?: string;
  viewedAt?: number;
};

export default function RecentlyViewedPage() {

  const [products, setProducts] =
    useState<Product[]>([]);
  const [user] =
  useAuthState(auth);  
  
// useEffect(() => {

//   const loadProducts =
//     async () => {

// if (user) {

//   const unsubscribe =
//     onSnapshot(

//       collection(
//         db,
//         "recentlyViewed",
//         user.uid,
//         "items"
//       ),

//       (snapshot) => {

//         const firebaseProducts =
//           snapshot.docs.map(
//             (doc) =>
//               doc.data() as Product
//           );

//         firebaseProducts.sort(
//           (a, b) =>
//             (b.viewedAt || 0) -
//             (a.viewedAt || 0)
//         );

//         setProducts(
//           firebaseProducts
//         );

//       }
//     );

//   return unsubscribe;

// }else {

//         const viewed =
//           JSON.parse(
//             localStorage.getItem(
//               "recentlyViewed"
//             ) || "[]"
//           );

//         const sortedProducts =
//           viewed.sort(
//             (
//               a: Product,
//               b: Product
//             ) =>
//               (b.viewedAt || 0) -
//               (a.viewedAt || 0)
//           );

//         setProducts(
//           sortedProducts
//         );

//       }

//     };

//   loadProducts();

// }, [user]);


useEffect(() => {

  if (user) {

    const unsubscribe =
      onSnapshot(

        collection(
          db,
          "recentlyViewed",
          user.uid,
          "items"
        ),

        (snapshot) => {

          const firebaseProducts =
            snapshot.docs.map(
              (doc) =>
                doc.data() as Product
            );

          firebaseProducts.sort(
            (a, b) =>
              (b.viewedAt || 0) -
              (a.viewedAt || 0)
          );

          console.log(firebaseProducts);
          setProducts(
            firebaseProducts
          );

        }
      );

    return () =>
      unsubscribe();

  }

  const viewed =
    JSON.parse(
      localStorage.getItem(
        "recentlyViewed"
      ) || "[]"
    );

  viewed.sort(
    (
      a: Product,
      b: Product
    ) =>
      (b.viewedAt || 0) -
      (a.viewedAt || 0)
  );

  setProducts(viewed);

}, [user]);

const clearHistory =
  async () => {

    try {

      if (user) {

        const snapshot =
          await getDocs(
            collection(
              db,
              "recentlyViewed",
              user.uid,
              "items"
            )
          );

        const deletes =
          snapshot.docs.map(
            (item) =>
              deleteDoc(
                doc(
                  db,
                  "recentlyViewed",
                  user.uid,
                  "items",
                  item.id
                )
              )
          );

        await Promise.all(
          deletes
        );

      }

      localStorage.removeItem(
        "recentlyViewed"
      );

      setProducts([]);

    } catch (error) {

      console.log(error);

    }

  };
  console.log(products);
  return (

    <div className="min-h-screen bg-gray-100 dark:bg-black transition">

      <Navbar />

      <div className="max-w-7xl mx-auto p-8">

        <div className="flex items-center justify-between mb-10">

          <h1 className="text-4xl font-bold">

            Recently Viewed

          </h1>

          {products.length > 0 && (

            <button
  onClick={
    clearHistory
  }
                className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg font-semibold"

>
            

              Clear History

            </button>

          )}

        </div>

        {products.length === 0 && (

          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-10 text-center">

            <h2 className="text-2xl font-bold mb-3">

              No Recently Viewed Products

            </h2>

            <p className="text-gray-500">

              Products you open will appear here.

            </p>

          </div>

        )}

        {products.length > 0 && (

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {products.map(
              (item) => (

                <ProductCard
                  key={item.id}
                  {...item}
                />

              )
            )}

          </div>

        )}

      </div>

    </div>
  );
}