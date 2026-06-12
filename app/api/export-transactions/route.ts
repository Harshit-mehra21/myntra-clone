import {
  collection,
  getDocs,
} from "firebase/firestore";

import { db }
from "@/lib/firebase";

export async function GET() {

  const snapshot =
    await getDocs(
      collection(
        db,
        "orders"
      )
    );

  const encoder =
    new TextEncoder();

  const stream =
    new ReadableStream({

      start(controller) {

        controller.enqueue(
          encoder.encode(
            "Invoice ID,Payment ID,Amount,Status\n"
          )
        );

        snapshot.docs.forEach(
          (doc) => {

            const data =
              doc.data();

            const row =
              `${data.invoiceId || ""},` +
              `${data.paymentId || ""},` +
              `${data.total || 0},` +
              `${data.status || ""}\n`;

            controller.enqueue(
              encoder.encode(
                row
              )
            );
          }
        );

        controller.close();
      },
    });

  return new Response(
    stream,
    {
      headers: {

        "Content-Type":
          "text/csv",

        "Content-Disposition":
          'attachment; filename="transactions.csv"',
      },
    }
  );
}