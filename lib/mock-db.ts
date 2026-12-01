// this was created by AI
// lib/mock-db.ts
import bcrypt from "bcryptjs";

export interface MockUser {
  id: number;
  username: string;
  passwordHash: string;
  name: string;
  role: "admin" | "user";
}

export interface CartItem {
  productId: number;
  quantity: number;
}

const HASH = bcrypt.hashSync("demo123", 10);

export const USERS: MockUser[] = [
  { id: 1, username: "john123", passwordHash: HASH, name: "John Doe", role: "admin" },
  { id: 2, username: "jane456", passwordHash: HASH, name: "Jane Smith", role: "user" },
  { id: 3, username: "mike789", passwordHash: HASH, name: "Mike Johnson", role: "user" },
  { id: 4, username: "sara321", passwordHash: HASH, name: "Sara Lee", role: "user" },
  { id: 5, username: "alex654", passwordHash: HASH, name: "Alex Kim", role: "user" },
];

export const CARTS: Record<string, CartItem[]> = {
  john123: [{ productId: 1, quantity: 2 }],
  jane456: [],
  mike789: [],
  sara321: [],
  alex654: [],
};