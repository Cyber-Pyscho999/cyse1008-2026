import { NextResponse } from "next/server";

// ─── GET /api/assignment5 ────────────────────────────────────────────────────
// Called when the browser (or fetch) makes a GET request.
// Returns a simple JSON object — no body needed.
//  GET() {
//   try {
//     console.log("[GET /api/assignment5] handler called");
//     return NextResponse.json({
//       message: "Hello from the Black River Market API part 2",
//       method: "GET",
//       timestamp: new Date().toISOString(),
//     });
//   } catch (error) {
//     console.error("[GET /api/assignment5] error =", error);
//     return NextResponse.json({ error: error.message }, { status: 500 });
//   }
// }

// ─── POST /api/assignment5 ───────────────────────────────────────────────────
// Called when fetch() sends method: 'POST' with a JSON body.
// We read the body with req.json(), then use the data in the response.
//  POST(req) {
//   try {
//     const body = await req.json(); // wait for the request body to arrive
//     const name = body.name || "stranger"; // pull out the 'name' field

//     console.log("[POST /api/assignment5] body received =", body);

//     return NextResponse.json({
//       message: `Hello, ${name}! Your POST request was received.`,
//       method: "POST",
//       received: body,
//       timestamp: new Date().toISOString(),
//     });
//   } catch (error) {
//     console.error("[POST /api/assignment5] error =", error);
//     return NextResponse.json({ error: error.message }, { status: 500 });
//   }
// }

export async function GET() {
  console.log('[GET /api/assignment5] handler called');

  return NextResponse.json({
    message: 'Hello from the Black River Market API',
    method: 'GET',
    timestamp: new Date().toISOString(),
  });
}

export async function POST(req) {
  const body = await req.json();
  const name = body.name || 'stranger';
  console.log('[POST /api/assignment5] body received =', body);

  return NextResponse.json({
    message: `Hello, ${name}! Your POST request was received.`,
    method: 'POST',
    received: body,
    timestamp: new Date().toISOString(),
  });
}


export async function GET() {
  const db = getDb();

  // 1. Ask Firestore for all documents in the 'products' collection
  const snapshot = await db.collection('products').get();

  // 2. Convert the snapshot into a plain array
  const products = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  // 3. Loop through the array to calculate summary numbers
  let totalStock = 0;
  let totalValue = 0;

  for (const product of products) {
    const stock = Number(product.stock ?? 0);
    const price = Number(product.price ?? 0);
    totalStock += stock;
    totalValue += stock * price;
  }

  // 4. Return the summary alongside the list
  return NextResponse.json({
    count: products.length,
    totalStock,
    totalValue: Number(totalValue.toFixed(2)),
    products: products.map((p) => ({
      id:    p.id,
      name:  p.name || p.title || 'Untitled',
      price: Number(p.price ?? 0),
      stock: Number(p.stock ?? 0),
    })),
  });
}
