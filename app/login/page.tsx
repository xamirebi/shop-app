"use client";

import { useEffect, useState } from "react";
import { useAuth } from "../components/AuthProvider";
import { Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const { user, loading: authLoading, login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && user) {
      router.replace("/");
    }
  }, [authLoading, user, router]);
  if (authLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600" />
      </main>
    );
  }
  if (user) return null;
  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (!username.trim() || !password) {
      setError("Please fill in both fields.");
      return;
    }

    setLoading(true);
    const err = await login(username, password);
    setLoading(false);

    if (err) setError(err);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-[#121212] px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-4 rounded-2xl bg-white dark:bg-[#1a1a1a] p-8 shadow-md"
      >
        <h1 className="text-2xl font-bold text-gray-900 dark:text-[#E1E1E1]">
          Sign in to NOVA
        </h1>

        <p className="text-sm text-gray-500 dark:text-gray-400">
          Demo account: <code>john123</code> / <code>demo123</code>
        </p>

        <div>
          <label className="block text-sm font-medium mb-1 dark:text-white">
            Username
          </label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent px-3 py-2 dark:text-white"
          />
        </div>

        <div className="relative">
          <label className="block text-sm font-medium mb-1 dark:text-white">
            Password
          </label>
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent px-3 py-2 dark:text-white"
          />
          <button
            type="button"
            onClick={() => setShowPassword((p) => !p)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-2 top-[calc(50%+12px)] -translate-y-1/2 p-1 text-gray-500 hover:text-gray-700 dark:text-gray-400"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {error && (
          <p role="alert" className="text-sm text-red-500">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl mt-3 bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
        >
          {loading && (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
          )}
          {loading ? "Signing in…" : "Sign in"}
        </button>
        <p className="text-sm text-center text-gray-500 dark:text-gray-400">
          New here?{" "}
          <Link href="/register" className="text-blue-600 hover:underline">
            Register
          </Link>
        </p>
      </form>
    </main>
  );
}
