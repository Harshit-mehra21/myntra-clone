"use client";

import { useEffect, useState } from "react";

import Navbar from "@/components/Navbar";

// import {
//   exportTransactionsCsv
// }
// from "@/lib/exportCsv";

// import {
//   collection,
//   getDocs,
//   query,
//   orderBy,
// } from "firebase/firestore";

// import { db } from "@/lib/firebase";

type Transaction = {
  id: string;
  invoiceId: string;
  paymentId: string;
  paymentMode: string;
  status: string;
  total: number;
  customer: string;
  createdAt: any;
};

export default function TransactionsPage() {

  const [transactions,
    setTransactions] =
      useState<Transaction[]>([]);

  const [filtered,
    setFiltered] =
      useState<Transaction[]>([]);

  const [statusFilter,
    setStatusFilter] =
      useState("All");

      const [totalPages,
 setTotalPages] =
 useState(1);
      
  const [sortBy,
    setSortBy] =
      useState("latest");

  const [page,
    setPage] =
      useState(1);

  const itemsPerPage = 10;

useEffect(() => {

  const fetchTransactions =
    async () => {

      const response =
 await fetch(

`/api/transactions?page=${page}&limit=10&status=${statusFilter}&sort=${sortBy}`

);


      const data =
        await response.json();

      setTransactions(
        data.records
      );

      setFiltered(
        data.records
      );
      setTotalPages(
  Math.ceil(
    data.total / 10
  )
);
    };

  fetchTransactions();

}, [
  page,
  statusFilter,
  sortBy
]);

//   useEffect(() => {

//     let data =
//       [...transactions];

//     if (
//       statusFilter !== "All"
//     ) {

//       data =
//         data.filter(
//           (item) =>
//             item.status ===
//             statusFilter
//         );
//     }

//     if (
//       sortBy === "amount"
//     ) {

//       data.sort(
//         (a, b) =>
//           b.total -
//           a.total
//       );

//     } else {

//       data.sort(
//         (a, b) =>

//           b.createdAt
//             ?.seconds -

//           a.createdAt
//             ?.seconds
//       );
//     }

//     setFiltered(data);

//   }, [
//     statusFilter,
//     sortBy,
//     transactions,
//   ]);

//   const start =
//     (page - 1) *
//     itemsPerPage;

//   const currentData =
//     filtered.slice(
//       start,
//       start +
//       itemsPerPage
//     );

  return (

    <div className="min-h-screen bg-gray-100 dark:bg-black">

      <Navbar />

      <div className="max-w-7xl mx-auto p-8">

        <h1 className="text-5xl font-bold mb-8">

          My Transactions

        </h1>

        {/* FILTERS */}

        <div className="flex gap-4 mb-8">

          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(
                e.target.value
              )
            }
            className="border p-3 rounded-lg"
          >

            <option>
              All
            </option>

            <option>
              Success
            </option>

            <option>
              Failed
            </option>

          </select>

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(
                e.target.value
              )
            }
            className="border p-3 rounded-lg"
          >

            <option value="latest">
              Latest
            </option>

            <option value="amount">
              Amount
            </option>

          </select>

        </div>

<button
 onClick={() =>
   window.open(
     "/api/export-transactions"
   )
 }
 className="bg-green-600 text-white px-5 py-3 rounded-lg"
>
 Export CSV
</button>

        {/* TABLE */}

        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl overflow-hidden">

          <table className="w-full">

            <thead>

              <tr className="border-b">

                <th className="p-4">
                  Invoice
                </th>

                <th className="p-4">
                  Payment
                </th>

                <th className="p-4">
                  Mode
                </th>

                <th className="p-4">
                  Amount
                </th>

                <th className="p-4">
                  Status
                </th>

                <th className="p-4">
                  Date
                </th>

                <th className="p-4">
 Receipt
</th>

<th className="p-4">
  Download
</th>
              </tr>

            </thead>

            <tbody>

              {filtered.map(
                (
                  transaction
                ) => (

                  <tr
                    key={
                      transaction.id
                    }
                    className="border-b"
                  >

                    <td className="p-4">

                      {
                        transaction.invoiceId
                      }

                    </td>

                    <td className="p-4">

                      {
                        transaction.paymentId
                      }

                    </td>

                    <td className="p-4">

                      {
                        transaction.paymentMode
                      }

                    </td>

                    <td className="p-4">

                      ₹
                      {
                        transaction.total
                      }

                    </td>

                    <td className="p-4">

                      {
                        transaction.status
                      }

                    </td>

                    <td className="p-4">

                      {
                        transaction.createdAt
                          ?.toDate?.()
                          ?.toLocaleString()
                      }

                    </td>

                    <td className="p-4">

  <button
    onClick={() =>
      window.open(
        `/api/receipt?id=${transaction.id}`
      )
    }
    className="bg-pink-500 text-white px-3 py-1 rounded"
  >

    Receipt

  </button>

</td>


<td>

<button
 className="bg-blue-500 text-white px-3 py-1 rounded"
>

 Download

</button>

</td>
                  </tr>

                )
              )}

            </tbody>

          </table>

        </div>

        {/* PAGINATION */}

        <div className="flex gap-4 mt-8">

          <button
            onClick={() =>
              setPage(
                Math.max(
                  page - 1,
                  1
                )
              )
            }
            className="bg-black text-white px-4 py-2 rounded"
          >

            Prev

          </button>

          <span>

            Page {page}

          </span>

          {/* <button
            onClick={() =>
              setPage(
                page + 1
              )
            }
            className="bg-black text-white px-4 py-2 rounded"
          > */}
<button
 onClick={() => {

   if (
     page <
     totalPages
   ) {

     setPage(
       page + 1
     );
   }

 }}
>
            Next

          </button>

        </div>

      </div>

    </div>
  );
}