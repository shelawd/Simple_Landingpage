import { useState } from "react";

const navLinks = [
  { href: "#", text: "Home" },
  { href: "#", text: "About" },
  { href: "#", text: "Furniture" },
  { href: "#", text: "Cart Catalogue" },
  { href: "#", text: "FAQ" },
];

// Komponen untuk setiap item link navigasi
const NavLinkItem = ({ href, text, onClick }) => (
  <a
    href={href}
    className="block text-gray-500 hover:text-[#6D2E93] font-light transition-colors lg:inline-block"
    onClick={onClick}
  >
    {text}
  </a>
);

// Komponen untuk tombol otentikasi
const AuthButtons = ({ isMobile = false }) => (
  <div
    className={`
      ${
        isMobile
          ? "flex flex-col space-y-3 pt-4 border-t border-gray-200"
          : "hidden lg:flex items-center space-x-4"
      }
    `}
  >
    <button
      className={`font-medium text-sm text-[#6D2E93] hover:underline transition-colors ${
        isMobile ? "w-full text-left" : ""
      }`}
    >
      Sign In
    </button>
    <button className="bg-[#A162C7] text-white px-4 py-2 rounded-full text-sm hover:bg-purple-700 transition-colors w-full lg:w-auto">
      Sign Up
    </button>
  </div>
);

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="bg-white sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-800">
          Furniture
        </h1>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex space-x-6 text-sm">
          {navLinks.map((link) => (
            <NavLinkItem key={link.text} {...link} />
          ))}
        </nav>

        {/* Desktop Buttons */}
        <AuthButtons />

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMobileMenu}
          className="lg:hidden flex flex-col space-y-1 p-2"
          aria-label="Toggle mobile menu"
          aria-expanded={isMobileMenuOpen}
        >
          <span
            className={`block w-6 h-0.5 bg-gray-600 transition-transform duration-300 ${
              isMobileMenuOpen ? "rotate-45 translate-y-1.5" : ""
            }`}
          ></span>
          <span
            className={`block w-6 h-0.5 bg-gray-600 transition-opacity duration-300 ${
              isMobileMenuOpen ? "opacity-0" : ""
            }`}
          ></span>
          <span
            className={`block w-6 h-0.5 bg-gray-600 transition-transform duration-300 ${
              isMobileMenuOpen ? "-rotate-45 -translate-y-1.5" : ""
            }`}
          ></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        } overflow-hidden bg-white border-t border-gray-200`}
      >
        <nav className="px-4 py-4 space-y-4">
          {navLinks.map((link) => (
            <NavLinkItem key={link.text} {...link} onClick={closeMobileMenu} />
          ))}
          <AuthButtons isMobile={true} />
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
