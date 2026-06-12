// "use client";

// import { useEffect, useState }
// from "react";

// import Navbar
// from "@/components/Navbar";

// import {
//   collection,
//   getDocs,
//   query,
//   orderBy,
// }
// from "firebase/firestore";

// import {
//   db,
// }
// from "@/lib/firebase";

// type AuditLog = {

//   id: string;

//   event: string;

//   orderId?: string;

//   paymentId?: string;

//   timestamp: any;
// };

// export default function AuditPage() {

//   const [logs,
//     setLogs] =
//       useState<AuditLog[]>(
//         []
//       );

//   useEffect(() => {

//     const fetchLogs =
//       async () => {

//         const snapshot =
//           await getDocs(

//             query(

//               collection(
//                 db,
//                 "auditLogs"
//               ),

//               orderBy(
//                 "timestamp",
//                 "desc"
//               )
//             )
//           );

//         const data =
//           snapshot.docs.map(
//             (doc) => ({

//               id: doc.id,

//               ...doc.data(),
//             })
//           ) as AuditLog[];

//         setLogs(data);
//       };

//     fetchLogs();

//   }, []);

//   return (

//     <div className="min-h-screen bg-gray-100">

//       <Navbar />

//       <div className="max-w-7xl mx-auto p-8">

//         <h1 className="text-5xl font-bold mb-8">

//           Audit Logs

//         </h1>

//         <div className="bg-white rounded-2xl shadow-xl overflow-hidden">

//           <table className="w-full">

//             <thead>

//               <tr className="border-b">

//                 <th className="p-4">

//                   Event

//                 </th>

//                 <th className="p-4">

//                   Order ID

//                 </th>

//                 <th className="p-4">

//                   Payment ID

//                 </th>

//                 <th className="p-4">

//                   Timestamp

//                 </th>

//               </tr>

//             </thead>

//             <tbody>

//               {logs.map(
//                 (log) => (

//                   <tr
//                     key={log.id}
//                     className="border-b"
//                   >

//                     <td className="p-4">

//                       {log.event}

//                     </td>

//                     <td className="p-4">

//                       {log.orderId ||
//                         "-"}

//                     </td>

//                     <td className="p-4">

//                       {log.paymentId ||
//                         "-"}

//                     </td>

//                     <td className="p-4">

//                       {log.timestamp
//                         ?.toDate?.()
//                         ?.toLocaleString()}

//                     </td>

//                   </tr>

//                 )
//               )}

//             </tbody>

//           </table>

//         </div>

//       </div>

//     </div>
//   );
// }



// code 2:





"use client";

import { useEffect, useState } from "react";

import Navbar from "@/components/Navbar";

import {
  collection,
  getDocs,
  query,
  orderBy,
} from "firebase/firestore";

import { db } from "@/lib/firebase";

type AuditLog = {
  id: string;
  event: string;
  paymentId?: string;
  orderId?: string;
  timestamp: any;
};

export default function AuditPage() {

  const [logs,
    setLogs] =
    useState<AuditLog[]>([]);

  useEffect(() => {

    const fetchLogs =
      async () => {

        const snapshot =
          await getDocs(
            query(
              collection(
                db,
                "auditLogs"
              ),
              orderBy(
                "timestamp",
                "desc"
              )
            )
          );

        const data =
          snapshot.docs.map(
            (doc) => ({
              id: doc.id,
              ...doc.data(),
            })
          ) as AuditLog[];

        setLogs(data);
      };

    fetchLogs();

  }, []);

  return (

    <div className="min-h-screen bg-gray-100">

      <Navbar />

      <div className="max-w-7xl mx-auto p-8">

        <h1 className="text-5xl font-bold mb-8">

          Audit Logs

        </h1>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">

          <table className="w-full">

            <thead>

              <tr className="border-b">

                <th className="p-4">
                  Event
                </th>

                <th className="p-4">
                  Payment ID
                </th>

                <th className="p-4">
                  Order ID
                </th>

                <th className="p-4">
                  Time
                </th>

              </tr>

            </thead>

            <tbody>

              {logs.map(
                (log) => (

                  <tr
                    key={log.id}
                    className="border-b"
                  >

                    <td className="p-4">
                      {log.event}
                    </td>

                    <td className="p-4">
                      {log.paymentId || "-"}
                    </td>

                    <td className="p-4">
                      {log.orderId || "-"}
                    </td>

                    <td className="p-4">
                      {log.timestamp
                        ?.toDate?.()
                        ?.toLocaleString()}
                    </td>

                  </tr>

                )
              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );
}