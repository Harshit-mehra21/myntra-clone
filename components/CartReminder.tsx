"use client";

import {
  useEffect,
} from "react";

import {
  sendNotification,
} from "@/lib/notifications";

export default function CartReminder() {

  useEffect(() => {

    const interval =
      setInterval(() => {

        const timestamp =
          localStorage.getItem(
            "cartReminder"
          );

        if (!timestamp)
          return;

        const diff =
          Date.now() -
          Number(timestamp);

        if (
          diff >
          60000
        ) {

          sendNotification(
            "Cart Reminder",
            "Items are waiting in your cart."
          );

          localStorage.removeItem(
            "cartReminder"
          );
        }

      }, 10000);

    return () =>
      clearInterval(
        interval
      );

  }, []);

  return null;
}