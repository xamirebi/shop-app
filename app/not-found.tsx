import Link from "next/link";

function NotFound() {
  return (
    <main className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
      <h1 className="text-8xl font-extrabold text-blue-600">404</h1>

      <h2 className="mt-4 text-3xl font-bold text-slate-900 dark:text-white">Page Not Found</h2>

      <p className="mt-3 text-slate-500 dark:text-white">
        Sorry, we couldn&apos;t find what you&apos;re looking for.
      </p>

      <Link
        href="/"
        className="mt-8 rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white hover:bg-blue-700"
      >
        Back to Home
      </Link>
    </main>
  );
}
export default NotFound