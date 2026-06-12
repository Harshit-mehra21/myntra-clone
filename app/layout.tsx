"use client";

import "./globals.css";

import {
  ReactNode,
  useEffect,
} from "react";
import ThemeProvider
from "@/components/ThemeProvider";
import Script
from "next/script";

import NotificationListener
from "@/components/NotificationListener";

import {
  Toaster,
} from "react-hot-toast";

import {
  useThemeStore,
} from "@/store/themeStore";
import CartReminder from "@/components/CartReminder";

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {

  // const darkMode =
  //   useThemeStore(
  //     (state) =>
  //       state.darkMode
  //   );

  // // APPLY DARK MODE
  // useEffect(() => {

  //   if (darkMode) {

  //     document.documentElement.classList.add(
  //       "dark"
  //     );

  //   } else {

  //     document.documentElement.classList.remove(
  //       "dark"
  //     );
  //   }

  // }, [darkMode]);

  return (

    <html lang="en">

      <head>

        {/* RAZORPAY SCRIPT */}
        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="beforeInteractive"
        />

      </head>

<body>

  <ThemeProvider>

    <NotificationListener/>

    <CartReminder/>
    {children}

    <Toaster position="top-right" />

  </ThemeProvider>

</body>
        

     

    </html>
  );
}