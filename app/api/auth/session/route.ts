// this was created by AI
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { USERS } from "@/lib/mock-db";

export async function GET() {
  const token = (await cookies()).get("session")?.value;
  if (!token) return NextResponse.json({ user: null }, { status: 401 });

  const decoded = Buffer.from(token, "base64").toString();
  if (!decoded.startsWith("session:")) {
    return NextResponse.json({ user: null }, { status: 401 });
  }

  const username = decoded.replace("session:", "");
  const user = USERS.find((u) => u.username === username);

  if (!user) return NextResponse.json({ user: null }, { status: 401 });

  return NextResponse.json({
    user: { username: user.username, name: user.name, role: user.role },
  });
}