"use client";

import { useState } from "react";

import { signInWithEmailAndPassword }
from "firebase/auth";

import { auth }
from "@/lib/firebase";

import { useRouter }
from "next/navigation";

import toast from "react-hot-toast";

export default function LoginPage() {

  const router = useRouter();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  // LOGIN FUNCTION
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

        router.push("/");

      } catch (error: any) {

        toast.error(error.message);

      } finally {

        setLoading(false);

      }
    };

  return (
    <main className="min-h-screen flex items-center justify-center bg-pink-50">

      <div className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md">

        <h1 className="text-4xl font-bold text-center mb-8 text-pink-500">
          Login
        </h1>

        {/* EMAIL */}
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          className="w-full border px-4 py-3 rounded-lg mb-4 outline-none"
        />

        {/* PASSWORD */}
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="w-full border px-4 py-3 rounded-lg mb-6 outline-none"
        />

        {/* BUTTON */}
        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-lg font-semibold transition"
        >

          {
            loading
              ? "Logging in..."
              : "Login"
          }

        </button>

      </div>

    </main>
  );
}