import { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full border-b border-gray-100 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <div className="flex items-center">
            <span className="text-xl font-bold text-gray-900">
              Stackline Systems<span className="text-emerald-500">.</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {["About", "Services", "How We Work", "Case Studies", "Solutions", "Contact"].map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  className="text-sm font-medium text-gray-600 hover:text-gray-900 transition"
                >
                  {item}
                </a>
              )
            )}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="#"
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition"
            >
              Login
            </a>
            <a
              href="#"
              className="rounded-full bg-emerald-500 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-600 transition"
            >
              Get started
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-100 focus:outline-none"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white">
          <div className="space-y-1 px-4 py-4">
            {["Demos", "Blog", "Works", "Elements", "Features", "Shop"].map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  className="block rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
                >
                  {item}
                </a>
              )
            )}

            <div className="mt-4 space-y-2">
              <a
                href="#"
                className="block text-sm font-medium text-gray-700 hover:underline"
              >
                Login
              </a>
              <a
                href="#"
                className="block rounded-full bg-emerald-500 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-emerald-600"
              >
                Get started
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
