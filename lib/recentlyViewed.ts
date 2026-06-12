// import {
//   collection,
//   getDocs,
//   doc,
//   setDoc,
// } from "firebase/firestore";

// import { db } from "@/lib/firebase";

// export async function mergeRecentlyViewed(
//   uid: string
// ) {
//   const local = JSON.parse(
//     localStorage.getItem(
//       "recentlyViewed"
//     ) || "[]"
//   );

//   const snapshot =
//     await getDocs(
//       collection(
//         db,
//         "recentlyViewed",
//         uid,
//         "items"
//       )
//     );

//   const server =
//     snapshot.docs.map(
//       (doc) => doc.data()
//     );
// console.log("MERGE STARTED");
// console.log("LOCAL:", local);
// console.log("SERVER:", server);
//   const merged = [
//     ...local,
//     ...server,
//   ];

//   const unique = Array.from(
//     new Map(
//       merged.map((item) => [
//         item.id,
//         item,
//       ])
//     ).values()
//   );

//   unique.sort(
//     (a: any, b: any) =>
//       b.viewedAt -
//       a.viewedAt
//   );

//   const latest =
//     unique.slice(0, 20);
// console.log("LOCAL:", local);
// console.log("SERVER:", server);
// console.log("MERGED:", latest);
//   localStorage.setItem(
//     "recentlyViewed",
//     JSON.stringify(latest)
//   );

//   for (const item of latest) {

//     await setDoc(
//       doc(
//         db,
//         "recentlyViewed",
//         uid,
//         "items",
//         item.id
//       ),
//       item
//     );

//   }
// }




import {
  doc,
  setDoc,
  getDoc
} from "firebase/firestore";

import { db }
from "@/lib/firebase";

export const addRecentlyViewed =
async (
  userId: string,
  product: any
) => {

  const ref =
    doc(
      db,
      "recentlyViewed",
      userId
    );

  const snap =
    await getDoc(ref);

  let products =
    snap.exists()
      ? snap.data().products || []
      : [];

  products =
    products.filter(
      (p: any) =>
        p.id !== product.id
    );

  products.unshift(product);

  products =
    products.slice(
      0,
      50
    );

  await setDoc(
    ref,
    {
      products,
      updatedAt:
        Date.now(),
    }
  );
};