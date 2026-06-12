// import { NextResponse }
// from "next/server";

// import crypto
// from "crypto";

// import {
//   collection,
//   addDoc,
//   getDocs,
//   query,
//   where,
// } from "firebase/firestore";

// import { db }
// from "@/lib/firebase";

// export async function POST(
//   request: Request
// ) {

//   try {

//     const body =
//       await request.text();

//     const signature =
//       request.headers.get(
//         "x-razorpay-signature"
//       );

//     const expectedSignature =
//       crypto
//         .createHmac(
//           "sha256",
//           process.env
//             .RAZORPAY_WEBHOOK_SECRET!
//         )
//         .update(body)
//         .digest("hex");

//     if (
//       signature !==
//       expectedSignature
//     ) {

//       return NextResponse.json(
//         {
//           error:
//             "Invalid Signature",
//         },
//         {
//           status: 400,
//         }
//       );
//     }

//     const event =
//       JSON.parse(body);

//     const paymentId =
//       event.payload
//         ?.payment
//         ?.entity
//         ?.id;

//     const existing =
//       await getDocs(
//         query(
//           collection(
//             db,
//             "orders"
//           ),
//           where(
//             "paymentId",
//             "==",
//             paymentId
//           )
//         )
//       );

//     if (
//       !existing.empty
//     ) {

//       return NextResponse.json(
//         {
//           message:
//             "Already Processed",
//         }
//       );
//     }

//     await addDoc(
//       collection(
//         db,
//         "auditLogs"
//       ),
//       {
//         event:
//           "WEBHOOK_RECEIVED",

//         paymentId,

//         timestamp:
//           new Date(),
//       }
//     );

//     return NextResponse.json({
//       success: true,
//     });

//   } catch {

//     return NextResponse.json(
//       {
//         error:
//           "Webhook Failed",
//       },
//       {
//         status: 500,
//       }
//     );
//   }
// }















import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";

import { db } from "@/lib/firebase";

export async function POST(
  request: Request
) {

  const payload =
    await request.json();

  const paymentId =
    payload.payload
      ?.payment
      ?.entity
      ?.id;

  if (!paymentId) {

    return Response.json(
      {
        error:
          "Invalid webhook",
      },
      {
        status: 400,
      }
    );
  }

  const existing =
    await getDocs(
      query(
        collection(
          db,
          "auditLogs"
        ),
        where(
          "paymentId",
          "==",
          paymentId
        ),
        where(
          "event",
          "==",
          "WEBHOOK_RECEIVED"
        )
      )
    );

  if (
    !existing.empty
  ) {

    return Response.json({
      message:
        "Already processed",
    });
  }

  await addDoc(
    collection(
      db,
      "auditLogs"
    ),
    {
      event:
        "WEBHOOK_RECEIVED",

      paymentId,

      timestamp:
        new Date(),
    }
  );

  return Response.json({
    success: true,
  });
}