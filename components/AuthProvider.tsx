"use client";

import { useEffect }
from "react";

import {
  onAuthStateChanged,
} from "firebase/auth";

import { auth }
from "@/lib/firebase";

import { useAuthStore }
from "@/store/authStore";

import {
  mergeRecentlyViewed,
} from "@/lib/recentlyViewed";

export default function AuthProvider({

  children,

}: {
  children: React.ReactNode;
}) {

  const setUser =
    useAuthStore(
      (state) => state.setUser
    );

  useEffect(() => {

    const unsubscribe =
      onAuthStateChanged(
        auth,
        async (user) => {

          setUser(user);

          if (user) {

            await mergeRecentlyViewed(
              user.uid
            );

          }

        }
      );

    return () => unsubscribe();

  }, [setUser]);

  return children;
}