"use client";

import { useEffect, useState } from "react";

import Navbar from "@/components/Navbar";

import toast from "react-hot-toast";


import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";

import { db } from "@/lib/firebase";

type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;

  brand?: string;

  description?: string;

  stock?: number;

  createdAt?: number;
};

export default function AdminProductsPage() {
const [brand, setBrand] =
  useState("");

const [description,
  setDescription] =
    useState("");

const [stock,
  setStock] =
    useState("");

const [search,
  setSearch] =
    useState("");

const [selectedCategory,
  setSelectedCategory] =
    useState("All");

const [sortBy,
  setSortBy] =
    useState("latest");

  const [products, setProducts] =
    useState<Product[]>([]);

  const [name, setName] =
    useState("");

  const [price, setPrice] =
    useState("");

  const [image, setImage] =
    useState("");
const [editBrand, setEditBrand] =
  useState("");

const [editDescription,
  setEditDescription] =
    useState("");

const [editStock,
  setEditStock] =
    useState("");
  const [category, setCategory] =
    useState("Fashion");
    const [editingId, setEditingId] =
  useState("");

const [editName, setEditName] =
  useState("");

const [editPrice, setEditPrice] =
  useState("");

const [editImage, setEditImage] =
  useState("");

const [editCategory, setEditCategory] =
  useState("");
  // FETCH PRODUCTS
  const fetchProducts = async () => {

    const snapshot =
      await getDocs(
        collection(db, "products")
      );

    const data =
      snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Product[];

    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ADD PRODUCT
  const handleAddProduct =
    async () => {

      if (
        !name ||
        !price ||
        !image
      ) {

        toast.error(
          "Fill all fields"
        );

        return;
      }

      try {

        await addDoc(
          collection(
            db,
            "products"
          ),
         {
  name,

  price:
    Number(price),

  image,

  category,

  brand,

  description,

  stock:
    Number(stock),

  createdAt:
    Date.now(),
}
        );

        toast.success(
          "Product added"
        );

        setName("");
        setPrice("");
        setImage("");
        setCategory("Fashion");
        setBrand("");
        setDescription("");
        setStock("");
        fetchProducts();

      } catch {

        toast.error(
          "Failed to add product"
        );
      }
    };


    const handleUpdate =
  async () => {

    try {

      await updateDoc(
        doc(
          db,
          "products",
          editingId
        ),
        {
          name: editName,
          price: Number(editPrice),
          image: editImage,
          category: editCategory,
          brand: editBrand,
    description: editDescription,
    stock: Number(editStock),
        }
      );

      toast.success(
        "Product updated"
      );

      setEditingId("");

      fetchProducts();

    } catch {

      toast.error(
        "Update failed"
      );

    }
  };


  // DELETE PRODUCT
  const handleDelete =
    async (id: string) => {

      try {

        await deleteDoc(
          doc(
            db,
            "products",
            id
          )
        );

        toast.success(
          "Product deleted"
        );

        fetchProducts();

      } catch {

        toast.error(
          "Delete failed"
        );
      }
    };



//{EDIT PRODUCT

  return (

    <div className="min-h-screen bg-gray-100 dark:bg-black">

      <Navbar />

      <div className="max-w-7xl mx-auto p-8">

          <h1 className="text-5xl font-bold m-10">

    Product Upload Panel

  </h1>

  <div className="bg-pink-500 text-white px-6 py-3 rounded-xl font-bold">

    Total Products:
    {" "}
    {products.length}
  </div>
    <div className="grid grid-cols-3 gap-4 mt-6">

  <div className="bg-white p-4 rounded-xl shadow">

    <p>Total Products</p>

    <h3 className="text-3xl font-bold">

      {products.length}

    </h3>

  </div>

  <div className="bg-white p-4 rounded-xl shadow">

    <p>Low Stock</p>

    <h3 className="text-3xl font-bold text-red-500">

      {
        products.filter(
          (p) =>
            (p.stock || 0) < 5
        ).length
      }

    </h3>

  </div>

  <div className="bg-white p-4 rounded-xl shadow">

    <p>Categories</p>

    <h3 className="text-3xl font-bold">

      {
        new Set(
          products.map(
            (p) =>
              p.category
          )
        ).size
      }

    </h3>

  </div>

</div>


        <div className="grid lg:grid-cols-2 gap-10">

          {/* FORM */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8">

            <h2 className="text-3xl font-bold mb-8">

              Add Product

            </h2>

            <select
  value={selectedCategory}
  onChange={(e)=>
    setSelectedCategory(
      e.target.value
    )
  }
  className="w-full border p-3 rounded-lg mb-4 text-black"
>
  <option value="All">
    All Categories
  </option>

  <option value="Fashion">
    Fashion
  </option>

  <option value="Electronics">
    Electronics
  </option>

  <option value="Shoes">
    Shoes
  </option>

  <option value="Beauty">
    Beauty
  </option>

  <option value="Accessories">
    Accessories
  </option>

</select>

{/* SORT DROPDOWN */}
  <select
    value={sortBy}
    onChange={(e)=>
      setSortBy(
        e.target.value
      )
    }
    className="w-full border p-3 rounded-lg mb-6 text-black"
  >
    <option value="latest">
      Latest First
    </option>

    <option value="oldest">
      Oldest First
    </option>

    <option value="high">
      Price High → Low
    </option>

    <option value="low">
      Price Low → High
    </option>

  </select>
<input
  type="text"
  placeholder="Search Product..."
  value={search}
  onChange={(e) =>
    setSearch(
      e.target.value
    )
  }
  className="w-full border p-3 rounded-lg mb-6 text-black"
/>
            <div className="space-y-5">

              <input
                type="text"
                placeholder="Product Name"
                value={name}
                onChange={(e) =>
                  setName(
                    e.target.value
                  )
                }
                className="w-full border p-4 rounded-lg text-black"
              />

              <input
                type="number"
                placeholder="Price"
                value={price}
                onChange={(e) =>
                  setPrice(
                    e.target.value
                  )
                }
                className="w-full border p-4 rounded-lg text-black"
              />

              <input
                type="text"
                placeholder="Image URL"
                value={image}
                onChange={(e) =>
                  setImage(
                    e.target.value
                  )
                }
                className="w-full border p-4 rounded-lg text-black"
              />



              <input
  type="text"
  placeholder="Brand"
  value={brand}
  onChange={(e)=>
    setBrand(
      e.target.value
    )
  }
  className="w-full border p-4 rounded-lg text-black"
/>

<textarea
  placeholder="Description"
  value={description}
  onChange={(e)=>
    setDescription(
       e.target.value
    )
  }
  className="w-full border p-4 rounded-lg text-black"
/>

<input
  type="number"
  placeholder="Stock Quantity"
  value={stock}
  onChange={(e)=>
    setStock(
       e.target.value
    )
  }
  className="w-full border p-4 rounded-lg text-black"
/>


              <select
                value={category}
                onChange={(e) =>
                  setCategory(
                    e.target.value
                  )
                }
                className="w-full border p-4 rounded-lg text-black"
              >

                <option>Fashion</option>
                <option>Electronics</option>
                <option>Shoes</option>
                <option>Beauty</option>
                <option>Accessories</option>

              </select>

              <button
                onClick={
                  handleAddProduct
                }
                className="w-full bg-pink-500 hover:bg-pink-600 text-white py-4 rounded-xl text-lg font-semibold"
              >

                Add Product

              </button>

            </div>

          </div>

          

          {/* PRODUCTS */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8">

            <h2 className="text-3xl font-bold mb-8">

              All Products

            </h2>

            <div className="space-y-5 max-h-[700px] overflow-y-auto">

              {products
  .filter(
    (product) =>
      product.name
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
  )

  .filter(
    (product) =>

      selectedCategory ===
      "All"

        ? true

        : product.category ===
          selectedCategory
  )

  .sort((a, b) => {

    if (
      sortBy === "high"
    ) {

      return (
        b.price -
        a.price
      );
    }

    if (
      sortBy === "low"
    ) {

      return (
        a.price -
        b.price
      );
    }

    if (
      sortBy === "oldest"
    ) {

      return (
        (a.createdAt || 0) -
        (b.createdAt || 0)
      );
    }

    return (
      (b.createdAt || 0) -
      (a.createdAt || 0)
    );

  })

  .map(
                (product) => (

                  <div
                    key={product.id}
                    className="flex items-center justify-between border-b pb-5"
                  >

                    <div className="flex items-center gap-5">

                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-24 h-24 object-cover rounded-xl"
                      />

                      <div>

                        <h3 className="text-xl font-bold">

                          {product.name}

                        </h3>

                        <p className="text-pink-500 font-bold mt-2">

                          ₹{product.price}

                        </p>

                       <p className="text-gray-500 mt-1">
  {product.category}
</p>

<p
  className={`font-semibold mt-1 ${
    (product.stock || 0) > 0
      ? "text-green-500"
      : "text-red-500"
  }`}
>

  Stock:
  {" "}
  {product.stock || 0}

</p>

                      </div>

                    </div>

                    <div className="flex gap-3">

  <button
   onClick={() => {

  setEditingId(
    product.id
  );

  setEditName(
    product.name
  );

  setEditPrice(
    String(
      product.price
    )
  );

  setEditImage(
    product.image
  );

  setEditCategory(
    product.category
  );

  setEditBrand(
    product.brand || ""
  );

  setEditDescription(
    product.description || ""
  );

  setEditStock(
    String(
      product.stock || 0
    )
  );

}}
    className="bg-blue-500 text-white px-4 py-2 rounded-lg"
  >

    Edit

  </button>

  <button
    onClick={() =>
      handleDelete(
        product.id
      )
    }
    className="bg-red-500 text-white px-4 py-2 rounded-lg"
  >

    Delete

  </button>

</div>

                  </div>

                )
              )}

            </div>

          </div>

        </div>

      </div>


      {
  editingId && (

    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      <div className="bg-white p-8 rounded-2xl w-[500px]">

        <h2 className="text-3xl font-bold mb-6">

          Edit Product

        </h2>

        <div className="space-y-4">

          <input
            value={editName}
            onChange={(e) =>
              setEditName(
                e.target.value
              )
            }
            className="w-full border p-3 rounded-lg"
          />

          <input
            value={editPrice}
            onChange={(e) =>
              setEditPrice(
                e.target.value
              )
            }
            className="w-full border p-3 rounded-lg"
          />

          <input
            value={editImage}
            onChange={(e) =>
              setEditImage(
                e.target.value
              )
            }
            className="w-full border p-3 rounded-lg"
          />

          <select
            value={editCategory}
            onChange={(e) =>
              setEditCategory(
                e.target.value
              )
            }
            className="w-full border p-3 rounded-lg"
          >

            <option>Fashion</option>
            <option>Electronics</option>
            <option>Shoes</option>
            <option>Beauty</option>
            <option>Accessories</option>

          </select>

          <div className="flex gap-4">

            <button
              onClick={
                handleUpdate
              }
              className="flex-1 bg-green-500 text-white py-3 rounded-lg"
            >

              Save

            </button>

            <button
              onClick={() =>
                setEditingId("")
              }
              className="flex-1 bg-gray-500 text-white py-3 rounded-lg"
            >

              Cancel

            </button>

          </div>

        </div>

      </div>

    </div>

  )
}

    </div>
  );
}