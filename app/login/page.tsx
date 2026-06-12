"use client";

import {
  useState,
} from "react";

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";

import {
  auth,
} from "@/lib/firebase";

import toast
from "react-hot-toast";

import {
  useRouter,
} from "next/navigation";

export default function LoginPage() {
const mergeRecentlyViewed =
  async () => {

    const local =
      JSON.parse(
        localStorage.getItem(
          "recentlyViewed"
        ) || "[]"
      );

    // fetch firestore items

    // merge

    // remove duplicates

    // sort by viewedAt

    // keep top 20

  };
  const router =
    useRouter();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  // LOGIN
  const handleLogin =
    async () => {

      try {

        setLoading(true);

        await signInWithEmailAndPassword(
          auth,
          email,
          password
        );

        toast.success(
          "Login successful"
        );
        mergeRecentlyViewed();
        router.push("/");

      } catch (error: any) {

        toast.error(
          error.message
        );

      } finally {

        setLoading(false);
      }
    };

  // REGISTER
  const handleRegister =
    async () => {

      try {

        setLoading(true);

        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

        toast.success(
          "Account created"
        );

        router.push("/");

      } catch (error: any) {

        toast.error(
          error.message
        );

      } finally {

        setLoading(false);
      }
    };

  return (

    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

      <div className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-md">

        <h1 className="text-4xl font-bold text-center mb-8 text-pink-500">

          MYNTRA

        </h1>

        <div className="space-y-5">

          {/* EMAIL */}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }
            className="w-full border p-4 rounded-lg outline-none focus:ring-2 focus:ring-pink-500"
          />

          {/* PASSWORD */}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            className="w-full border p-4 rounded-lg outline-none focus:ring-2 focus:ring-pink-500"
          />

          {/* LOGIN */}
          <button
            onClick={
              handleLogin
            }
            disabled={loading}
            className="w-full bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-lg font-semibold transition"
          >

            {
              loading
                ? "Loading..."
                : "Login"
            }

          </button>

          {/* REGISTER */}
          <button
            onClick={
              handleRegister
            }
            disabled={loading}
            className="w-full bg-black hover:bg-gray-800 text-white py-3 rounded-lg font-semibold transition"
          >

            {
              loading
                ? "Loading..."
                : "Create Account"
            }

          </button>

        </div>

      </div>

    </div>
  );
}