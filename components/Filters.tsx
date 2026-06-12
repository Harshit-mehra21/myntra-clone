"use client";

import {
  useSearchStore,
} from "@/store/searchStore";

const categories = [

  "All",

  "Fashion",

  "Electronics",

  "Shoes",

  "Beauty",

  "Accessories",
];

export default function Filters() {

  const category =
    useSearchStore(
      (state) => state.category
    );

  const maxPrice =
    useSearchStore(
      (state) => state.maxPrice
    );

  const setCategory =
    useSearchStore(
      (state) =>
        state.setCategory
    );

  const setMaxPrice =
    useSearchStore(
      (state) =>
        state.setMaxPrice
    );

  return (

    <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-24">

      <h2 className="text-2xl font-bold mb-6">

        Filters

      </h2>

      {/* CATEGORY */}
      <div className="mb-8">

        <h3 className="font-bold mb-4">

          Categories

        </h3>

        <div className="space-y-3">

          {categories.map(
            (item) => (

              <button
                key={item}
                onClick={() =>
                  setCategory(item)
                }
                className={`block w-full text-left px-4 py-2 rounded-lg transition ${
                  category === item
                    ? "bg-pink-500 text-white"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
              >

                {item}

              </button>

            )
          )}

        </div>

      </div>

      {/* PRICE */}
      <div>

        <h3 className="font-bold mb-4">

          Max Price:
          {" "}
          ₹{maxPrice}

        </h3>

        <input
          type="range"
          min="500"
          max="100000"
          step="500"
          value={maxPrice}
          onChange={(e) =>
            setMaxPrice(
              Number(
                e.target.value
              )
            )
          }
          className="w-full"
        />

      </div>

    </div>
  );
}