import {
  collection,
  getDocs
} from "firebase/firestore";

import { db }
from "@/lib/firebase";

export const getRecommendations =
async (
  category: string,
  currentId: string
) => {

  const snapshot =
    await getDocs(
      collection(
        db,
        "products"
      )
    );

  const products =
    snapshot.docs.map(
      (doc) => ({
        id: doc.id,
        ...doc.data(),
      })
    );

  return products

    .filter(
      (product: any) =>

        product.category ===
          category &&

        product.id !==
          currentId
    )

    .slice(0, 4);
};