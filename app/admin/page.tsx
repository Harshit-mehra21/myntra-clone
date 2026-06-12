"use client";

import {
  useEffect,
  useState,
} from "react";

import Navbar
from "@/components/Navbar";

import {
  useAdminStore,
} from "@/store/adminStore";

import {
  ShoppingBag,
  IndianRupee,
  Package,
  Users,
} from "lucide-react";

import useThemeConfig
from "@/hooks/useThemeConfig";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import {
  collection,
  getDocs,
  addDoc,
} from "firebase/firestore";

import {
  db,
} from "@/lib/firebase";

type Product = {

  id: string;

  name: string;

  price: number;

  image: string;

  category: string;
};

type Order = {

  id: string;

  total: number;

  cart: Product[];
};

export default function AdminPage() {

  const isAdmin =
    useAdminStore(
      (state) =>
        state.isAdmin
    );

    const themeConfig =
  useThemeConfig();

  const [products,
    setProducts] =
      useState<Product[]>([]);

  const [orders,
    setOrders] =
      useState<Order[]>([]);

  const [revenue,
    setRevenue] =
      useState(0);

      const sendOrderNotification =
  async () => {

    try {

      await addDoc(
        collection(
          db,
          "orderNotifications"
        ),
        {
          title:
            "Order Shipped",

          message:
            "Your order is on the way",

          createdAt:
            new Date(),
        }
      );

    } catch (error) {

      console.log(error);
    }
  };
  // FETCH DATA
  useEffect(() => {

    const fetchData =
      async () => {

        // PRODUCTS
        const productSnapshot =
          await getDocs(
            collection(
              db,
              "products"
            )
          );

        const productData =
          productSnapshot.docs.map(
            (doc) => ({

              id:
                doc.id,

              ...doc.data(),
            })
          ) as Product[];

        setProducts(
          productData
        );

        // ORDERS
        const orderSnapshot =
          await getDocs(
            collection(
              db,
              "orders"
            )
          );

        const orderData =
          orderSnapshot.docs.map(
            (doc) => ({

              id:
                doc.id,

              ...doc.data(),
            })
          ) as Order[];

        setOrders(
          orderData
        );

        // REVENUE
        let totalRevenue = 0;

        orderData.forEach(
          (order) => {

            totalRevenue +=
              order.total || 0;
          }
        );

        setRevenue(
          totalRevenue
        );
      };

    fetchData();

  }, []);

  // SALES CHART
  const salesData = [

    {
      name: "Products",
      value:
        products.length,
    },

    {
      name: "Orders",
      value:
        orders.length,
    },

    {
      name: "Revenue",
      value:
        revenue,
    },
  ];

  // CATEGORY CHART
  const categoryData = [

    {
      name: "Fashion",
      value:
        products.filter(
          (p) =>
            p.category ===
            "Fashion"
        ).length,
    },

    {
      name: "Electronics",
      value:
        products.filter(
          (p) =>
            p.category ===
            "Electronics"
        ).length,
    },

    {
      name: "Shoes",
      value:
        products.filter(
          (p) =>
            p.category ===
            "Shoes"
        ).length,
    },

    {
      name: "Beauty",
      value:
        products.filter(
          (p) =>
            p.category ===
            "Beauty"
        ).length,
    },

    {
      name: "Accessories",
      value:
        products.filter(
          (p) =>
            p.category ===
            "Accessories"
        ).length,
    },
  ];

  const COLORS = [

    "#ec4899",
    "#3b82f6",
    "#22c55e",
    "#f59e0b",
    "#8b5cf6",
  ];

  // ADMIN CHECK
  if (!isAdmin) {

    return (

      <div className="p-20 text-4xl font-bold">

        Access Denied

      </div>
    );
  }

  return (

<div
  className={`min-h-screen ${themeConfig.background} transition`}
>
      <Navbar />

      <div className="max-w-7xl mx-auto p-8">

        {/* TITLE */}
        <h1 className="text-5xl font-bold mb-10">

          Admin Dashboard

        </h1>

        {/* BUTTON */}
        <div className="mb-8">

          <a
            href="/admin/products"
className={`${themeConfig.button} text-white px-6 py-3 rounded-xl font-semibold`}          >

            Manage Products

          </a>

        </div>

        {/* STATS */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* PRODUCTS */}
< div className={`${themeConfig.card} rounded-2xl shadow-xl p-8`}>
            <div className="flex items-center justify-between">

              <div>

                <p className="text-gray-500">

                  Total Products

                </p>

                <h2 className="text-4xl font-bold mt-3">

                  {products.length}

                </h2>

              </div>

              <Package
                size={50}
                className="text-pink-500"
              />

            </div>

          </div>

          {/* ORDERS */}
          <div className={`${themeConfig.card} rounded-2xl shadow-xl p-8`}>

            <div className="flex items-center justify-between">

              <div>

                <p className="text-gray-500">

                  Total Orders

                </p>

                <h2 className="text-4xl font-bold mt-3">

                  {orders.length}

                </h2>

              </div>

              <ShoppingBag
                size={50}
                className="text-blue-500"
              />

            </div>

          </div>

          {/* REVENUE */}
          <div className={`${themeConfig.card} rounded-2xl shadow-xl p-8`}>

            <div className="flex items-center justify-between">

              <div>

                <p className="text-gray-500">

                  Revenue

                </p>

                <h2 className="text-4xl font-bold mt-3">

                  ₹{revenue}

                </h2>

              </div>

              <IndianRupee
                size={50}
                className="text-green-500"
              />

            </div>

          </div>

          {/* USERS */}
          <div className={`${themeConfig.card} rounded-2xl shadow-xl p-8`}>

            <div className="flex items-center justify-between">

              <div>

                <p className="text-gray-500">

                  Users

                </p>

                <h2 className="text-4xl font-bold mt-3">

                  120

                </h2>

              </div>

              <Users
                size={50}
                className="text-purple-500"
              />

            </div>

          </div>

        </div>

        {/* CHARTS */}
        <div className="grid lg:grid-cols-2 gap-10 mt-12">

          {/* SALES CHART */}
          <div className={`${themeConfig.card} rounded-2xl shadow-xl p-8`}>

            <h2 className="text-3xl font-bold mb-8">

              Sales Analytics

            </h2>

            <div className="h-[400px]">

              <ResponsiveContainer
                width="100%"
                height="100%"
              >

                <BarChart
                  data={salesData}
                >

                  <XAxis
                    dataKey="name"
                  />

                  <YAxis />

                  <Tooltip />

                  <Bar
                    dataKey="value"
                    fill="#ec4899"
                    radius={[
                      10,
                      10,
                      0,
                      0,
                    ]}
                  />

                </BarChart>

              </ResponsiveContainer>

            </div>

          </div>

          {/* PIE CHART */}
          <div className={`${themeConfig.card} rounded-2xl shadow-xl p-8`}>

            <h2 className="text-3xl font-bold mb-8">

              Category Analytics

            </h2>

            <div className="h-[400px]">

              <ResponsiveContainer
                width="100%"
                height="100%"
              >

                <PieChart>

                  <Pie
                    data={
                      categoryData
                    }
                    dataKey="value"
                    outerRadius={130}
                    label
                  >

                    {
                      categoryData.map(
                        (
                          entry,
                          index
                        ) => (

                          <Cell
                            key={index}
                            fill={
                              COLORS[
                                index %
                                COLORS.length
                              ]
                            }
                          />

                        )
                      )
                    }

                  </Pie>

                  <Tooltip />

                </PieChart>

              </ResponsiveContainer>

            </div>

          </div>

        </div>

        {/* RECENT ORDERS */}
          <div className={`${themeConfig.card} rounded-2xl shadow-xl p-8`}>

          <h2 className="text-3xl font-bold mb-8">

            Recent Orders

          </h2>

          <div className="space-y-5">

            {
              orders.length === 0 && (

                <p className="text-gray-500">

                  No orders yet

                </p>

              )
            }

            {orders.map(
              (
                order,
                index
              ) => (

                <div
                  key={index}
                  className="border-b pb-5"
                >

                  <div className="flex items-center justify-between">

                    <div>

                      <h3 className="font-bold text-xl">

                        Order #{index + 1}

                      </h3>

                      <p className="text-gray-500 mt-2">

                        {
                          order.cart?.length || 0
                        }
                        {" "}
                        products

                      </p>

                    </div>

<div className="flex items-center gap-4">

  <button
    onClick={() =>
      sendOrderNotification()
    }
    className="bg-green-500 text-white px-4 py-2 rounded-lg"
  >
    Ship Order
  </button>

  <h3 className="text-2xl font-bold text-pink-500">
    ₹{order.total}
  </h3>

</div>

                  </div>

                </div>

              )
            )}

          </div>

        </div>

      </div>

    </div>
  );
}