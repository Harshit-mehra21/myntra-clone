import jsPDF from "jspdf";

import {
  doc,
  getDoc,
} from "firebase/firestore";

import { db }
from "@/lib/firebase";

export async function GET(
  request: Request
) {

  const { searchParams } =
    new URL(request.url);

  const id =
    searchParams.get("id");

  if (!id) {

    return new Response(
      "Missing ID",
      {
        status: 400,
      }
    );
  }

  const orderRef =
    doc(
      db,
      "orders",
      id
    );

  const snapshot =
    await getDoc(
      orderRef
    );

  if (
    !snapshot.exists()
  ) {

    return new Response(
      "Order not found",
      {
        status: 404,
      }
    );
  }

  const order =
    snapshot.data();

  const pdf =
    new jsPDF();

  pdf.text(
    "MYNTRA RECEIPT",
    20,
    20
  );

  pdf.text(
    `Invoice ID: ${order.invoiceId}`,
    20,
    40
  );

  pdf.text(
    `Payment ID: ${order.paymentId}`,
    20,
    60
  );

  pdf.text(
    `Customer: ${order.customer}`,
    20,
    80
  );

  pdf.text(
    `Amount: ₹${order.total}`,
    20,
    100
  );

  pdf.text(
    `Status: ${order.status}`,
    20,
    120
  );

  pdf.text(
    `Date: ${new Date().toLocaleString()}`,
    20,
    140
  );

  const pdfBuffer =
    pdf.output(
      "arraybuffer"
    );

  return new Response(
    pdfBuffer,
    {
      headers: {
        "Content-Type":
          "application/pdf",

        "Content-Disposition":
          `attachment; filename=receipt-${id}.pdf`,
      },
    }
  );
}