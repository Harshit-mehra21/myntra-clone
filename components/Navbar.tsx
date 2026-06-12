"use client";

import Link from "next/link";
import { useEffect } from "react";
import { products } from "@/data/products";
import {
  useState,
} from "react";
import ThemeToggle
from "./ThemeToggle";
import {
  ShoppingBag,
  Heart,
  Search,
  LogOut,
  User,
  Moon,
  Sun,
  Package,
  ShieldCheck,
  History,
} from "lucide-react";

import {
  Receipt
} from "lucide-react";

import useThemeConfig
from "@/hooks/useThemeConfig";

import {
  useCartStore,
} from "@/store/cartStore";

import {
  useWishlistStore,
} from "@/store/wishlistStore";

import {
  useSearchStore,
} from "@/store/searchStore";

import {
  useThemeStore,
} from "@/store/themeStore";

import {
  signOut,
} from "firebase/auth";

import {
  auth,
} from "@/lib/firebase";

import {
  useAuthState,
} from "react-firebase-hooks/auth";

import toast
from "react-hot-toast";

export default function Navbar() {

  // USER
  const [user] =
    useAuthState(auth);


    const themeConfig =
  useThemeConfig();



  // CART
  const cart =
    useCartStore(
      (state) => state.cart
    );

  // WISHLIST
  const wishlist =
    useWishlistStore(
      (state) => state.wishlist
    );

  // SEARCH
  const search =
    useSearchStore(
      (state) => state.search
    );

  const setSearch =
    useSearchStore(
      (state) =>
        state.setSearch
    );

  // THEME
// const theme =
//   useThemeStore(
//     (state) =>
//       state.theme
//   );

//   const toggleTheme =
//     useThemeStore(
//       (state) =>
//         state.toggleTheme
//     );
const [showSuggestions, setShowSuggestions] =
  useState(false);

const suggestions =
  products
    .filter((product) =>
      product.name
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    )
    .slice(0, 5);
  // MOBILE MENU
  const [showMenu,
    setShowMenu] =
      useState(false);

  // LOGOUT
  const handleLogout =
    async () => {

      try {

        await signOut(auth);

        toast.success(
          "Logged out"
        );

      } catch {

        toast.error(
          "Logout failed"
        );
      }
    };

  return (

<nav
  className={`sticky top-0 z-50 backdrop-blur-xl ${themeConfig.navbar}`}
>
      <div className="max-w-7xl mx-auto px-4 lg:px-8">

        <div className="flex items-center justify-between h-20 gap-6">

          {/* LEFT */}
          <div className="flex items-center gap-10">

            {/* LOGO */}
            <Link href="/">

              <h1 className="text-3xl font-black tracking-wide">

                <span className="text-pink-500">

                  MYNTRA

                </span>

              </h1>

            </Link>

            {/* MENU */}
            <div className="hidden lg:flex items-center gap-8 font-semibold text-sm">

              <Link
                href="/"
                className="hover:text-pink-500 transition"
              >

                MEN

              </Link>

              <Link
                href="/"
                className="hover:text-pink-500 transition"
              >

                WOMEN

              </Link>

              <Link
                href="/"
                className="hover:text-pink-500 transition"
              >

                KIDS

              </Link>

              <Link
                href="/"
                className="hover:text-pink-500 transition"
              >

                BEAUTY

              </Link>

              <Link
                href="/"
                className="hover:text-pink-500 transition"
              >

                STUDIO

              </Link>

            </div>

          </div>

          {/* SEARCH */}
<div className="relative w-full">

  <Search
    size={20}
    className="absolute left-4 top-4 text-gray-400"
  />

  <input
    type="text"
    placeholder="Search for products, brands and more"
    value={search}
    onChange={(e) => {

      setSearch(
        e.target.value
      );

      setShowSuggestions(
        true
      );
    }}
className={`w-full ${themeConfig.input} border border-transparent focus:border-pink-500 rounded-full py-3.5 pl-12 pr-5 text-sm transition`}  />

  {showSuggestions &&
    search.length > 0 && (

    <div className={'absolute top-14 left-0 w-full ${themeConfig.card} rounded-2xl shadow-xl overflow-hidden'}>

      {suggestions.map(
        (product) => (

          <Link
            key={product.id}
            href={`/product/${product.id}`}
            onClick={() =>
              setShowSuggestions(
                false
              )
            }
          >

            <div className="flex items-center gap-4 p-4 hover:bg-gray-100 dark:hover:bg-gray-800">

              <img
                src={product.image}
                alt={product.name}
                className="w-12 h-12 rounded-lg object-cover"
              />

              <div>

                <h3 className="font-medium">

                  {product.name}

                </h3>

                <p className="text-pink-500 font-bold">

                  ₹{product.price}

                </p>

              </div>

            </div>

          </Link>

        )
      )}

    </div>

  )}

</div>

          {/* RIGHT */}
          <div className="flex items-center gap-6">

            {/* THEME */}
            {/* <button
              onClick={
                toggleTheme
              }
              className="hover:scale-110 transition"
            >

              {
                darkMode

                  ? (
                    <Sun
                      size={22}
                    />
                  )

                  : (
                    <Moon
                      size={22}
                    />
                  )
              }

            </button> */}
<ThemeToggle />
            {/* PROFILE */}
            <Link
              href="/profile"
              className="hidden md:flex flex-col items-center text-xs font-semibold hover:text-pink-500 transition"
            >

              <User size={20} />

              <span className="mt-1">

                Profile

              </span>

            </Link>

            {/* ORDERS */}
            <Link
              href="/orders"
              className="hidden md:flex flex-col items-center text-xs font-semibold hover:text-pink-500 transition"
            >

              <Package
                size={20}
              />

              <span className="mt-1">

                Orders

              </span>

            </Link>
           
           <Link
  href="/transactions"
  className="hidden md:flex flex-col items-center text-xs font-semibold hover:text-pink-500 transition"
>

  <Receipt size={20} />

  <span className="mt-1">

    Transactions

  </span>

</Link>




{/* RECENTLY VIEWED */}
<Link
  href="/recently-viewed"
  className="hidden md:flex flex-col items-center text-xs font-semibold hover:text-pink-500 transition"
>

  <History size={20} />

  <span className="mt-1">

    Recent

  </span>

</Link>



            {/* ADMIN */}
            <Link
              href="/admin"
              className="hidden md:flex flex-col items-center text-xs font-semibold hover:text-pink-500 transition"
            >

              <ShieldCheck
                size={20}
              />

              <span className="mt-1">

                Admin

              </span>

            </Link>

            {/* WISHLIST */}
            <Link
              href="/wishlist"
              className="relative flex flex-col items-center text-xs font-semibold hover:text-pink-500 transition"
            >

              <Heart size={22} />

              <span className="mt-1">

                Wishlist

              </span>

              {wishlist.length > 0 && (

                <span className="absolute -top-2 right-0 bg-pink-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">

                  {wishlist.length}

                </span>

              )}

            </Link>

            {/* CART */}
            <Link
              href="/cart"
              className="relative flex flex-col items-center text-xs font-semibold hover:text-pink-500 transition"
            >

              <ShoppingBag
                size={22}
              />

              <span className="mt-1">

                Bag

              </span>

              {cart.length > 0 && (

                <span className="absolute -top-2 right-0 bg-pink-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">

                  {cart.length}

                </span>

              )}

            </Link>

            {/* LOGIN */}
            {user ? (

              <button
                onClick={
                  handleLogout
                }
                className="hidden md:flex items-center gap-2 bg-black hover:bg-gray-800 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition"
              >

                <LogOut
                  size={18}
                />

                Logout

              </button>

            ) : (

              <Link href="/login">

                <button className="hidden md:flex bg-pink-500 hover:bg-pink-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition">

                  Login

                </button>

              </Link>

            )}

          </div>

        </div>

      </div>

    </nav>
  );
}