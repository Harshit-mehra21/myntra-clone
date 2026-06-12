"use client";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "@/lib/firebase";
import {
  useEffect,
  useState,
} from "react";

import {
  useParams,
} from "next/navigation";

import toast
from "react-hot-toast";

import Navbar
from "@/components/Navbar";

import ProductCard
from "@/components/ProductCard";

import {
  doc,
  getDoc,
  collection,
  getDocs,
  setDoc,
} from "firebase/firestore";

import {
  db,
} from "@/lib/firebase";

import {
  useCartStore,
} from "@/store/cartStore";

import useThemeConfig
from "@/hooks/useThemeConfig";

import {
  useReviewStore,
} from "@/store/reviewStore";

import {
  Star,
} from "lucide-react";

import {
  addRecentlyViewed
}
from "@/lib/recentlyViewed";


type Product = {

  id: string;

  name: string;

  price: number;

  image: string;

  category: string;

  viewedAt?: number;
};

export default function ProductPage() {

  const params =
    useParams();

    const themeConfig =
  useThemeConfig();

  const id =
    params.id as string;

    const [user] = useAuthState(auth);
  const [product,
    setProduct] =
      useState<Product | null>(
        null
      );

  const [recommendedProducts,
    setRecommendedProducts] =
      useState<Product[]>(
        []
      );
const [
  recommendations,
  setRecommendations
] = useState<any[]>([]);
  // CART
  const addToCart =
    useCartStore(
      (state) =>
        state.addToCart
    );

  // REVIEWS
  const reviews =
    useReviewStore(
      (state) =>
        state.reviews
    );

  const addReview =
    useReviewStore(
      (state) =>
        state.addReview
    );

  // FORM
  const [name, setName] =
    useState("");

  const [comment,
    setComment] =
      useState("");

  const [rating,
    setRating] =
      useState(5);

  // FETCH PRODUCT
  useEffect(() => {

    const fetchProduct =
      async () => {

        try {

          const docRef =
            doc(
              db,
              "products",
              id
            );

          const snapshot =
            await getDoc(
              docRef
            );

          if (
            snapshot.exists()
          ) {

            const productData = {

              id:
                snapshot.id,

              ...snapshot.data(),
            } as Product;

            setProduct(
              productData
            );
            await addRecentlyViewed(
  "demo-user",
  product
);


// LOCAL STORAGE

const existing =
  JSON.parse(
    localStorage.getItem(
      "recentlyViewed"
    ) || "[]"
  );

const filtered =
  existing.filter(
    (item: any) =>
      item.id !== productData.id
  );

filtered.unshift({
  ...productData,
  viewedAt: Date.now(),
});

const latest =
  filtered.slice(0, 20);

localStorage.setItem(
  "recentlyViewed",
  JSON.stringify(latest)
);


const user =
  auth.currentUser;

if (user) {

  await setDoc(
    doc(
      db,
      "recentlyViewed",
      user.uid,
      "items",
      productData.id
    ),
    {
      ...productData,
      viewedAt: Date.now(),
    }
  );

}


//             // RECENTLY VIEWED LOCAL STORAGE

// const viewedProduct = {
//   ...productData,
//   viewedAt: Date.now(),
// };

// const localHistory = JSON.parse(
//   localStorage.getItem("recentlyViewed") || "[]"
// );

// const filteredHistory = localHistory.filter(
//   (item: any) =>
//     item.id !== productData.id
// );

// const updatedHistory = [
//   viewedProduct,
//   ...filteredHistory,
// ].slice(0, 20);

// localStorage.setItem(
//   "recentlyViewed",
//   JSON.stringify(updatedHistory)
// );

            // FETCH RECOMMENDATIONS
            const productsSnapshot =
              await getDocs(
                collection(
                  db,
                  "products"
                )
              );

            const allProducts =
              productsSnapshot.docs.map(
                (doc) => ({

                  id:
                    doc.id,

                  ...doc.data(),
                })
              ) as Product[];

            const recommended =
              allProducts
                .filter(
                  (item) =>

                    item.category ===
                      productData.category &&

                    item.id !==
                      productData.id
                )
                .slice(0, 4);

            setRecommendedProducts(
              recommended
            );
          }

        } catch (
          error
        ) {

          console.log(
            error
          );
        }
      };

    fetchProduct();

  }, [id]);

  if (!product) {

    return (

      <div className="p-10 text-4xl">

        Loading...

      </div>
    );
  }

  // REVIEWS
  const productReviews =
    reviews.filter(
      (review) =>
        review.productId === id
    );

  // AVG RATING
  const averageRating =
    productReviews.length > 0

      ? (
          productReviews.reduce(
            (
              total,
              review
            ) =>

              total +
              review.rating,

            0
          ) /

          productReviews.length
        ).toFixed(1)

      : "No ratings";

  return (

<div
  className={`min-h-screen ${themeConfig.background} transition`}
>
      <Navbar />

      <div className="max-w-7xl mx-auto p-8">

        {/* PRODUCT */}
<div
  className={`grid md:grid-cols-2 gap-10 ${themeConfig.card} rounded-2xl shadow-xl p-8`}
>
          {/* IMAGE */}
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-[550px] object-cover rounded-2xl"
          />

          {/* DETAILS */}
          <div>

            <h1 className="text-5xl font-bold">

              {product.name}

            </h1>

            <p className="text-3xl text-pink-500 font-bold mt-6">

              ₹{product.price}

            </p>

            {/* RATING */}
            <div className="flex items-center gap-3 mt-5">

              <Star
                fill="gold"
                color="gold"
              />

              <span className="text-xl font-semibold">

                {averageRating}

              </span>

            </div>

            <p className="mt-6 text-gray-600 dark:text-gray-300 text-lg leading-8">

              Premium quality product with amazing comfort and style.

            </p>

            {/* BUTTON */}
            <button
              onClick={() => {

                addToCart({
                  id:
                    product.id,

                  name:
                    product.name,

                  price:
                    product.price,

                  image:
                    product.image,

                  quantity: 1,
                });

                toast.success(
                  "Added to cart"
                );
              }}
className={`mt-10 ${themeConfig.button} text-white px-10 py-4 rounded-xl text-lg font-semibold`}            >

              Add To Bag

            </button>

          </div>

        </div>

        {/* REVIEWS */}

        {/* WRITE REVIEW */}
<div className="mt-12">

  <div className={'${themeConfig.card} rounded-2xl shadow-xl p-8'}>

    <h2 className="text-3xl font-bold mb-8">

      Write Review

    </h2>

    <div className="space-y-5">

      <input
        type="text"
        placeholder="Your Name"
        value={name}
        onChange={(e) =>
          setName(
            e.target.value
          )
        }
        className="w-full border p-4 rounded-lg text-black"
      />

      <textarea
        placeholder="Write review..."
        value={comment}
        onChange={(e) =>
          setComment(
            e.target.value
          )
        }
        className="w-full border p-4 rounded-lg h-32 text-black"
      />

      {/* RATING */}
      <select
        value={rating}
        onChange={(e) =>
          setRating(
            Number(
              e.target.value
            )
          )
        }
        className="w-full border p-4 rounded-lg text-black"
      >

        <option value={5}>
          5 Stars
        </option>

        <option value={4}>
          4 Stars
        </option>

        <option value={3}>
          3 Stars
        </option>

        <option value={2}>
          2 Stars
        </option>

        <option value={1}>
          1 Star
        </option>

      </select>

      {/* BUTTON */}
      <button
        onClick={() => {

          if (
            !name ||
            !comment
          ) {

            toast.error(
              "Fill all fields"
            );

            return;
          }

          addReview({

            productId: id,

            user: name,

            rating,

            comment,
          });

          toast.success(
            "Review added"
          );

          setName("");

          setComment("");

          setRating(5);
        }}
className={`w-full ${themeConfig.button} text-white py-4 rounded-xl text-lg font-semibold`}      >

        Submit Review

      </button>

    </div>

  </div>

</div>
        <div className="mt-12">

          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8">

            <h2 className="text-3xl font-bold mb-8">

              Customer Reviews

            </h2>

            {productReviews.map(
              (
                review,
                index
              ) => (

                <div
                  key={index}
                  className="border-b pb-5 mb-5"
                >

                  <div className="flex items-center justify-between">

                    <h3 className="font-bold">

                      {review.user}

                    </h3>

                    <span>

                      ⭐
                      {review.rating}

                    </span>

                  </div>

                  <p className="mt-3">

                    {review.comment}

                  </p>

                </div>

              )
            )}

          </div>

        </div>

        {/* RECOMMENDATIONS */}
        <div className="mt-16">

          <h2 className="text-4xl font-bold mb-10">

            You May Also Like

          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {recommendedProducts.map(
              (item) => (

                <ProductCard
                  key={item.id}
                  {...item}
                />

              )
            )}

          </div>

        </div>

      </div>

    </div>
  );
}