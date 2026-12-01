// this was created by AI
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { USERS } from "@/lib/mock-db";

export async function POST(req: Request) {
  const { username, password } = await req.json();
  const user = USERS.find((u) => u.username === username);
  const isValid = user ? await bcrypt.compare(password, user.passwordHash) : false;

  if (!user || !isValid) {
    return NextResponse.json(
      { message: "Invalid username or password" },
      { status: 401 }
    );
  }

  const token = Buffer.from(`session:${user.username}`).toString("base64");

  (await cookies()).set("session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24,
  });

  return NextResponse.json({
    username: user.username,
    name: user.name,
    role: user.role,
  });
}