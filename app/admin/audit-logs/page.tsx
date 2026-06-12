"use client";

import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function AuditLogsPage() {

  const [logs, setLogs] =
    useState<any[]>([]);

  useEffect(() => {

    const fetchLogs =
      async () => {

        const snapshot =
          await getDocs(
            collection(
              db,
              "auditLogs"
            )
          );

        setLogs(
          snapshot.docs.map(
            (doc) => ({
              id: doc.id,
              ...doc.data(),
            })
          )
        );
      };

    fetchLogs();

  }, []);

  return (

    <div className="p-8">

      <h1 className="text-4xl font-bold mb-8">

        Audit Logs

      </h1>

      {logs.map((log) => (

        <div
          key={log.id}
          className="border-b py-4"
        >

          <p>{log.event}</p>

          <p>{log.paymentId}</p>

        </div>

      ))}

    </div>
  );
}