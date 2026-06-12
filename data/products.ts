export type Product = {

  id: number;

  name: string;

  price: number;

  image: string;

  category: string;
};

export let products: Product[] = [

  {
    id: 1,
    name: "Nike Air Max",
    price: 4999,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    category: "Footwear",
  },

  {
    id: 2,
    name: "Oversized Hoodie",
    price: 1999,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
    category: "Fashion",
  },

  {
    id: 3,
    name: "iPhone 15",
    price: 79999,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    category: "Electronics",
  },

  {
    id: 4,
    name: "Sony Headphones",
    price: 8999,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    category: "Electronics",
  },
];

// ADD PRODUCT FUNCTION
export const addProduct =
  (product: Product) => {

    products.push(product);
  };