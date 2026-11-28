"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
function Navbar() {
  const pathname = usePathname();
  const links = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/cart", label: "Cart" },
  ];

  return (
    <div className="bg-white/70 backdrop-blur dark:bg-black/70 border-b border-gray-300 dark:border-transparent shadow-md sticky top-0 z-50">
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
                  className={`px-2 text-black dark:text-[#E1E1E1] transition-transform hover:scale-105 ${
                    isActive
                      ? "text-blue-600 dark:text-blue-400 font-semibold"
                      : ""
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
