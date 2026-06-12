"use client";

import { useState }
from "react";

import {
  createUserWithEmailAndPassword,
} from "firebase/auth";

import {
  doc,
  setDoc,
} from "firebase/firestore";

import {
  auth,
  db,
} from "@/lib/firebase";

import { useRouter }
from "next/navigation";

import toast
from "react-hot-toast";

export default function RegisterPage() {

  const router =
    useRouter();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  // REGISTER
  const handleRegister =
    async () => {

      try {

        setLoading(true);

        // CREATE USER
        const userCredential =
          await createUserWithEmailAndPassword(
            auth,
            email,
            password
          );

        const user =
          userCredential.user;

        // SAVE USER TO FIRESTORE
        await setDoc(
          doc(db, "users", user.uid),
          {
            email: user.email,
            uid: user.uid,
            createdAt:
              new Date(),
          }
        );

        toast.success(
          "Account created successfully"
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
          Create Account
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
          onClick={handleRegister}
          disabled={loading}
          className="w-full bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-lg font-semibold transition"
        >

          {
            loading
              ? "Creating Account..."
              : "Register"
          }

        </button>

      </div>

    </main>
  );
}