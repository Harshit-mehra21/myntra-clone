import {
  doc,
  runTransaction
} from "firebase/firestore";

import { db }
from "@/lib/firebase";

export const updateCartQuantity =
async (
  userId: string,
  productId: string,
  change: number
) => {

  const cartRef =
    doc(
      db,
      "carts",
      userId
    );

  await runTransaction(
    db,

    async (
      transaction
    ) => {

      const cartDoc =
        await transaction.get(
          cartRef
        );

      const data =
        cartDoc.exists()
          ? cartDoc.data()
          : {
              cart: [],
              savedItems: [],
            };

      const cart =
        data.cart || [];

      const index =
        cart.findIndex(
          (item: any) =>
            item.id ===
            productId
        );

      if (
        index >= 0
      ) {

        cart[index]
          .quantity +=
          change;

        if (
          cart[index]
            .quantity <= 0
        ) {

          cart.splice(
            index,
            1
          );
        }
      }

      transaction.set(
        cartRef,
        {
          ...data,
          cart,
          updatedAt:
            Date.now(),
        }
      );
    }
  );
};