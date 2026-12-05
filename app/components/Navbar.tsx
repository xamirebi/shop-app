"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useAuth } from "./AuthProvider";
import { useTheme } from "next-themes";
import { FaMoon, FaSun } from "react-icons/fa";
import { useEffect, useRef, useState } from "react";
function Navbar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const links = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/cart", label: "Cart" },
  ];
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState<boolean>(false);
  const wrapperRef = useRef<HTMLButtonElement>(null);
  const sidebarRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const handleclickoutside = (e: MouseEvent) => {
      if (
        open &&
        wrapperRef.current &&
        sidebarRef.current &&
        !sidebarRef.current.contains(e.target as Node) &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleclickoutside);
    return () => document.removeEventListener("mousedown", handleclickoutside);
  }, [open]);
  return (
    <div className="bg-white/70 backdrop-blur transition-all dark:bg-black/70 border-b border-gray-300 dark:border-transparent shadow-md sticky top-0 z-50">
      <div className="container mx-auto">
        <div className="flex items-center justify-between py-2">
          <Link href="/">
            <h1 className="text-xl font-bold text-black dark:text-[#E1E1E1]">
              NOVA
            </h1>
          </Link>

          <nav className="flex gap-2">
            {links.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href ||
                    pathname.startsWith(`${link.href}/`);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`hidden sm:block px-2 pt-1 text-black dark:text-[#E1E1E1] transition-transform hover:scale-105 ${
                    isActive
                      ? "text-blue-600 dark:text-blue-400 font-semibold"
                      : ""
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="ml-1 pl-4 sm:border-l  border-gray-300 dark:border-gray-700 flex items-center gap-3">
              {user ? (
                <>
                  <span className="font-semibold dark:text-white">
                    Hi, {user.name}
                  </span>
                  <button
                    onClick={logout}
                    className="text-red-500 transition-transform hover:scale-105"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  className="text-sm font-semibold text-blue-600 transition-transform hover:scale-105"
                >
                  Login
                </Link>
              )}
              <div className="flex items-center justify-center">
                <button
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  aria-label="Toggle theme"
                  className="relative flex h-8 w-8 items-center justify-center rounded-full transition-transform hover:scale-95"
                >
                  <FaSun className="absolute h-5 w-5 rotate-0 scale-100 transition-transform duration-300 dark:-rotate-90 dark:scale-0" />
                  <FaMoon className="absolute h-5 w-5 rotate-90 scale-0 transition-transform duration-300 dark:rotate-0 dark:scale-100" />
                </button>
                <button
                  ref={wrapperRef}
                  onClick={() => setOpen((prev) => !prev)}
                  aria-label="Side Bar"
                  className={`h-8 w-8 mr-2 text-xl sm:hidden transition-all duration-300 ${open ? "rotate-x-180" : "rotate-y-180"}`}
                >
                  {open ? "✕" : "☰"}
                </button>

                <aside
                  ref={sidebarRef}
                  className={`fixed top-0 sm:hidden left-0 z-60 h-screen w-56 transition-all duration-300 ease-in-out bg-blue-600 dark:bg-gray-900 p-4 text-white
          ${open ? "translate-x-0" : "-translate-x-full"}`}
                >
                  <nav className="flex flex-col p-4 gap-7">
                    {links.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="text-[#E1E1E1] transition-transform hover:scale-105"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </nav>
                </aside>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
