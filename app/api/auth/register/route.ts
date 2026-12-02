// this was created by AI
// app/api/auth/register/route.ts
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createUser, USERS } from "@/lib/mock-db";

export async function POST(req: Request) {
  let body: { username?: string; password?: string; name?: string };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Invalid JSON" }, { status: 400 });
  }

  const { username, password, name } = body;

  // 🔒 Server-side validation (client validation is UX only)
  if (!username || !password || !name) {
    return NextResponse.json(
      { message: "Username, password, and name are required." },
      { status: 400 }
    );
  }

  if (username.length < 3) {
    return NextResponse.json(
      { message: "Username must be at least 3 characters." },
      { status: 400 }
    );
  }

  if (password.length < 4) {
    return NextResponse.json(
      { message: "Password must be at least 4 characters." },
      { status: 400 }
    );
  }

  // ✅ Create user (role is forced to "user" inside createUser)
  const error = await createUser(username, password, name);
  if (error) {
    return NextResponse.json({ message: error }, { status: 409 }); // 409 = conflict
  }

  // 🔑 Auto-login after signup (same cookie logic as /api/auth/login)
  const user = USERS.find((u) => u.username === username)!;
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