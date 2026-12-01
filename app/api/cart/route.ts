// this was created by AI
// app/api/cart/route.ts
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { CARTS, USERS } from "@/lib/mock-db";

async function getCurrentUser() {
  const token = (await cookies()).get("session")?.value;
  if (!token) return null;
  const decoded = Buffer.from(token, "base64").toString();
  if (!decoded.startsWith("session:")) return null;
  const username = decoded.replace("session:", "");
  return USERS.find((u) => u.username === username) || null;
}

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ items: CARTS[user.username] || [] });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const { productId } = await req.json();
  const cart = CARTS[user.username] || [];
  
  const existing = cart.find((item) => item.productId === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ productId, quantity: 1 });
  }
  
  CARTS[user.username] = cart;
  return NextResponse.json({ ok: true, items: cart });
}

export async function DELETE(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const productId = Number(searchParams.get("productId"));

  const cart = CARTS[user.username] || [];
  CARTS[user.username] = cart.filter((item) => item.productId !== productId);

  return NextResponse.json({ ok: true, items: CARTS[user.username] });
}