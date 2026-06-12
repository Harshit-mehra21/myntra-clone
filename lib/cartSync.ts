// import {
//   doc,
//   setDoc,
// } from "firebase/firestore";

// import { db }
// from "@/lib/firebase";

// export const saveCartToFirestore =
// async (
//   userId: string,
//   cart: any[],
//   savedItems: any[]
// ) => {

//   await setDoc(
//     doc(
//       db,
//       "carts",
//       userId
//     ),
//     {
//       cart,
//       savedItems,
//       updatedAt:
//         new Date(),
//     }
//   );
// };

// import {
//   getDoc,
// } from "firebase/firestore";

// export const getCartFromFirestore =
// async (
//   userId: string
// ) => {

//   const snapshot =
//     await getDoc(
//       doc(
//         db,
//         "carts",
//         userId
//       )
//     );

//   if (
//     snapshot.exists()
//   ) {

//     return snapshot.data();
//   }

//   return {
//     cart: [],
//     savedItems: [],
//   };
// };



import {
  doc,
  getDoc,
  setDoc,
  runTransaction,
} from "firebase/firestore";

import { db } from "./firebase";

export async function getCartFromFirestore(
  userId: string
) {
  const ref = doc(
    db,
    "carts",
    userId
  );

  const snap =
    await getDoc(ref);

  return snap.exists()
    ? snap.data()
    : {
        cart: [],
        savedItems: [],
      };
}

export async function saveCartToFirestore(
  userId: string,
  cart: any[],
  savedItems: any[]
) {
  const ref = doc(
    db,
    "carts",
    userId
  );

  await runTransaction(
    db,
    async (
      transaction
    ) => {

      const snap =
        await transaction.get(
          ref
        );

      const version =
        snap.exists()
          ? snap.data()
              .version || 0
          : 0;

      transaction.set(
        ref,
        {
          cart,
          savedItems,
          version:
            version + 1,
          updatedAt:
            new Date(),
        }
      );
    }
  );
}