"use client";

import { useEffect } from "react";

import {
  collection,
  onSnapshot,
} from "firebase/firestore";

import { db } from "@/lib/firebase";

import {
  sendNotification,
} from "@/lib/notifications";

export default function NotificationListener() {

  useEffect(() => {

    const unsubscribe =
      onSnapshot(
        collection(
          db,
          "orderNotifications"
        ),
        (snapshot) => {

          snapshot.docChanges()
            .forEach((change) => {

              if (
                change.type === "added"
              ) {

                const data =
                  change.doc.data();

                sendNotification(
                  data.title,
                  data.message
                );
              }
            });
        }
      );

    return unsubscribe;

  }, []);

  return null;
}