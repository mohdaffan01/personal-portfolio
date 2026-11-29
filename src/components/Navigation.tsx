import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

interface NavItem {
  href: string;
  label: string;
}

const Navigation: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  const toggleMobileMenu = (): void => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = (): void => {
    setIsMobileMenuOpen(false);
  };

  const scrollToSection = (href: string): void => {
    const element = document.querySelector<HTMLElement>(href);
    if (element) {
      const navHight = 60;
      const elementPosition = element.offsetTop - navHight;
      window.scrollTo({
        top: elementPosition,
        behavior: "smooth",
      });
    }
    closeMobileMenu(); // close mobile menu after clicking
  };

  useEffect(() => {
    const handleScroll = (): void => {
      setIsScrolled(window.scrollY > 50); //Scrolled down more than 50px
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems: NavItem[] = [
    { href: "#about", label: "About" },
    { href: "#projects", label: "Projects" },
    { href: "#skills", label: "skills" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-black/80 backdrop-blur-md border-b border-red-500/80 hover:border-red-600/50 shadow-lg" : "bg-transparent"}`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <div
            className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-red-500 via-red-600 to-red-900 bg-clip-text text-transparent hover:opacity-80 cursor-pointer transition-opacity"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            PortFolio
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative text-zinc-400 hover:text-red-500 transition-colors font-medium text-sm group py-1"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-red-600 shadow-[0_0_8px_rgba(220,38,38,0.9)] transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/*Mobile button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 text-zinc-300 hover:text-red-500 transition-colors cursor-pointer"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
        {/* Mobile menu */}
        <div
          className={`md:hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? "max-h-64 opacity-100 mt-4" : "max-h-0 opacity-0 overflow-hidden "}`}
        >
          <div className="bg-zinc-900/95 border border-zinc-800 rounded-xl shadow-2xl p-4 space-y-4 backdrop-blur-lg">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                className="relative text-zinc-300 hover:text-red-500 transition-colors py-2 font-medium group block"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-red-600 shadow-[0_0_8px_rgba(220,38,38,0.9)] transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
