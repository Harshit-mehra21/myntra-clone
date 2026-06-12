import { create }
from "zustand";

type CouponStore = {

  coupon: string;

  discount: number;

  applyCoupon:
    (code: string) => void;
};

export const useCouponStore =
  create<CouponStore>(
    (set) => ({

      coupon: "",

      discount: 0,

      applyCoupon:
        (code) => {

          // COUPONS
          if (
            code === "MYNTRA10"
          ) {

            set({
              coupon: code,
              discount: 10,
            });

          } else if (
            code === "MYNTRA20"
          ) {

            set({
              coupon: code,
              discount: 20,
            });

          } else {

            set({
              coupon: "",
              discount: 0,
            });
          }
        },
    }))
