import {
  collection,
  getDocs
} from "firebase/firestore";

import { db } from "@/lib/firebase";

type Product = {
  id: string;
  name?: string;
  price: number;
  stock: number;
  isActive: boolean;
};

type ValidationResult = {
  valid: boolean;
  message?: string;
};

export const validateCart =
async (
  cart: any[]
): Promise<ValidationResult> => {

  const snapshot =
    await getDocs(
      collection(
        db,
        "products"
      )
    );

  const products: Product[] =
    snapshot.docs.map(
      (doc) => ({
        id: doc.id,
        ...(doc.data() as Omit<Product, "id">),
      })
    );

  for (const item of cart) {

    const product =
      products.find(
        (p) =>
          p.id === String(item.id)
      );

    if (!product) {

      return {
        valid: false,
        message:
          `${item.name} not found`,
      };
    }

    if (
      product.isActive === false
    ) {

      return {
        valid: false,
        message:
          `${item.name} discontinued`,
      };
    }

    if (
      item.quantity >
      product.stock
    ) {

      return {
        valid: false,
        message:
          `${item.name} out of stock`,
      };
    }

    if (
      item.price !==
      product.price
    ) {

      return {
        valid: false,
        message:
          `${item.name} price changed`,
      };
    }
  }

  return {
    valid: true,
    message: "",
  };
};