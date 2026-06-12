import Razorpay
from "razorpay";

import { NextResponse }
from "next/server";



export async function POST(
  req: Request
) {

  console.log(
  "KEY EXISTS:",
  !!process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID
);

console.log(
  "SECRET EXISTS:",
  !!process.env.RAZORPAY_SECRET
);
  const razorpay =
  new Razorpay({

    key_id:
      process.env
        .NEXT_PUBLIC_RAZORPAY_KEY_ID,

    key_secret:
      process.env
        .RAZORPAY_SECRET,
  });

  try {

    const body =
      await req.json();

    const options = {

      amount:
        body.amount * 100,

      currency: "INR",

      receipt:
        "receipt_order_" +
        Math.random(),
    };

    const order =
      await razorpay.orders.create(
        options
      );

    return NextResponse.json(
      order
    );

  } catch (error) {

    console.log(error);

    return NextResponse.json(
      {
        error:
          "Something went wrong",
      },
      {
        status: 500,
      }
    );
  }
}