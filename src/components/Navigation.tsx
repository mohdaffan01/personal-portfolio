import React, { useState, useEffect, useRef } from "react";
import { Menu, X, Sun, Moon, Download } from "lucide-react";
import { Theme } from "../hooks/useTheme";
import { resumeData } from "../data/resume";

interface NavItem {
  href: string;
  id: string;
  label: string;
}

interface NavigationProps {
  theme: Theme;
  toggleTheme: () => void;
}

const navItems: NavItem[] = [
  { href: "#hero", id: "hero", label: "HOME" },
  { href: "#about", id: "about", label: "ABOUT" },
  { href: "#projects", id: "projects", label: "PROJECTS" },
  { href: "#skills", id: "skills", label: "SKILLS" },
  { href: "#contact", id: "contact", label: "CONTACT" },
];

const Navigation: React.FC<NavigationProps> = ({ theme, toggleTheme }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const isManualScrollingRef = useRef<boolean>(false);
  const manualScrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const toggleMobileMenu = (): void => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const closeMobileMenu = (): void => {
    setIsMobileMenuOpen(false);
  };

  const scrollToSection = (href: string, id: string): void => {
    setActiveSection(id);
    isManualScrollingRef.current = true;
    if (manualScrollTimerRef.current) {
      clearTimeout(manualScrollTimerRef.current);
    }
    manualScrollTimerRef.current = setTimeout(() => {
      isManualScrollingRef.current = false;
    }, 800);

    if (id === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      closeMobileMenu();
      return;
    }
    const element = document.querySelector<HTMLElement>(href);
    if (element) {
      const navHeight = 88;
      const elementPosition = element.offsetTop - navHeight;
      window.scrollTo({
        top: elementPosition,
        behavior: "smooth",
      });
    }
    closeMobileMenu();
  };

  useEffect(() => {
    const handleScroll = (): void => {
      if (isManualScrollingRef.current) return;

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (atBottom) {
        setActiveSection(navItems[navItems.length - 1].id);
        return;
      }

      const scrollPos = window.scrollY + 180;
      for (let i = navItems.length - 1; i >= 0; i--) {
        const section = document.getElementById(navItems[i].id);
        if (section && section.offsetTop <= scrollPos) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (manualScrollTimerRef.current) {
        clearTimeout(manualScrollTimerRef.current);
      }
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-3 sm:px-6">
      <div className="mx-auto max-w-6xl rounded-2xl border border-[#ddd6c8] bg-[#faf7f0]/90 px-4 py-2.5 shadow-sm backdrop-blur-md transition-colors duration-300 dark:border-[#262a31] dark:bg-[#16191d]/90 dark:shadow-[0_8px_30px_rgba(0,0,0,0.45)]">
        <div className="flex items-center justify-between gap-4">
          {/* Left Brand Emblem */}
          <button
            type="button"
            onClick={() => scrollToSection("#hero", "hero")}
            className="flex items-center gap-3 text-left cursor-pointer group"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d8d0c1] bg-[#f2ede2] text-sm font-bold text-[#1c1917] transition-colors group-hover:border-[#ff7a18]/60 dark:border-[#2e333c] dark:bg-[#1e2228] dark:text-[#f4f4f5]">
              <span>A</span>
            </div>
            <div className="leading-tight">
              <div className="text-sm font-bold tracking-[0.18em] text-[#1c1917] dark:text-[#f4f4f5]">
                AFFAN
              </div>
              <div className="font-mono text-[9px] tracking-[0.18em] text-[#78716c] uppercase dark:text-[#7c828d]">
                FULL STACK DEVELOPER
              </div>
            </div>
          </button>

          {/* Center Floating Pill Nav */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center rounded-full border border-[#ddd6c8] bg-[#f0ebe0] p-1 dark:border-[#2a2f38] dark:bg-[#1c2026]"
          >
            {navItems.map((item, idx) => {
              const isActive = activeSection === item.id;
              const hideDivider = isActive || (idx > 0 && activeSection === navItems[idx - 1].id);
              return (
                <React.Fragment key={item.id}>
                  {idx > 0 && (
                    <span
                      className={`mx-1 h-3.5 w-px shrink-0 transition-opacity duration-150 ${
                        hideDivider
                          ? "opacity-0"
                          : "bg-[#d6cfc2] opacity-100 dark:bg-[#2c313a]"
                      }`}
                    />
                  )}
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.href, item.id);
                    }}
                    className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.12em] whitespace-nowrap transition-colors duration-150 ${
                      isActive
                        ? "border-[#d8d0c1] bg-[#faf7f0] text-[#1c1917] shadow-xs dark:border-[#343a44] dark:bg-[#262b33] dark:text-[#f4f4f5]"
                        : "border-transparent text-[#57534e] hover:text-[#1c1917] dark:text-[#8b919c] dark:hover:text-[#f4f4f5]"
                    }`}
                  >
                    {isActive && (
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff7a18] shadow-[0_0_8px_#ff7a18]" />
                    )}
                    <span>{item.label}</span>
                  </a>
                </React.Fragment>
              );
            })}
          </nav>

          {/* Right: Resume Download + Circular Theme Toggle + Mobile Menu Button */}
          <div className="flex items-center gap-2.5">
            <a
              href={resumeData.fileUrl}
              download={resumeData.fileUrl.startsWith("http") ? undefined : resumeData.fileName}
              target={resumeData.fileUrl.startsWith("http") ? "_blank" : undefined}
              rel={resumeData.fileUrl.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label="Download Resume PDF"
              className="group hidden sm:inline-flex h-10 items-center gap-2 rounded-xl border border-[#d8d0c1] bg-[#faf7f0] px-3.5 font-mono text-[11px] font-medium tracking-[0.12em] text-[#1c1917] uppercase shadow-xs transition-all duration-200 hover:border-[#ff7a18]/60 hover:text-[#ff7a18] dark:border-[#343a44] dark:bg-[#262b33] dark:text-[#f4f4f5] dark:hover:border-[#ff7a18]/60 dark:hover:text-[#ff8a2b]"
            >
              <Download className="h-3.5 w-3.5 text-[#ff7a18] transition-transform duration-200 group-hover:translate-y-[1px]" />
              <span>{resumeData.label}</span>
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d8d0c1] bg-[#f2ede2] text-[#ff7a18] shadow-[0_0_16px_rgba(255,122,24,0.18)] transition-all duration-300 hover:scale-105 hover:border-[#ff7a18]/60 hover:shadow-[0_0_20px_rgba(255,122,24,0.35)] cursor-pointer dark:border-[#2e333c] dark:bg-[#1e2329] dark:text-[#ff8a2b] dark:shadow-[inset_0_0_12px_rgba(255,122,24,0.16)]"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={toggleMobileMenu}
              aria-label="Toggle mobile menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d8d0c1] bg-[#f2ede2] text-[#57534e] transition-colors hover:border-[#ff7a18]/60 hover:text-[#ff7a18] cursor-pointer md:hidden dark:border-[#2e333c] dark:bg-[#1e2329] dark:text-zinc-300"
            >
              {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden transition-all duration-300 ease-in-out ${
            isMobileMenuOpen ? "mt-3 max-h-96 opacity-100" : "max-h-0 overflow-hidden opacity-0"
          }`}
        >
          <div className="space-y-1.5 rounded-xl border border-[#ddd6c8] bg-[#f2ede2] p-2.5 dark:border-[#2a2f38] dark:bg-[#1c2026]">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href, item.id);
                  }}
                  className={`flex items-center gap-2.5 rounded-lg px-3 py-2 font-mono text-xs tracking-[0.14em] transition-colors ${
                    isActive
                      ? "bg-[#faf7f0] text-[#1c1917] dark:bg-[#262b33] dark:text-[#f4f4f5]"
                      : "text-[#57534e] hover:text-[#ff7a18] dark:text-[#8b919c]"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isActive
                        ? "bg-[#ff7a18] shadow-[0_0_8px_#ff7a18]"
                        : "bg-zinc-300 dark:bg-zinc-600"
                    }`}
                  />
                  {item.label}
                </a>
              );
            })}
            <a
              href={resumeData.fileUrl}
              download={resumeData.fileUrl.startsWith("http") ? undefined : resumeData.fileName}
              target={resumeData.fileUrl.startsWith("http") ? "_blank" : undefined}
              rel={resumeData.fileUrl.startsWith("http") ? "noopener noreferrer" : undefined}
              onClick={closeMobileMenu}
              className="group mt-1.5 flex items-center justify-center gap-2 rounded-xl border border-[#d8d0c1] bg-[#faf7f0] px-3 py-2 font-mono text-[11px] font-medium tracking-[0.12em] text-[#1c1917] uppercase shadow-xs transition-colors hover:border-[#ff7a18]/60 hover:text-[#ff7a18] dark:border-[#343a44] dark:bg-[#262b33] dark:text-[#f4f4f5] dark:hover:border-[#ff7a18]/60 dark:hover:text-[#ff8a2b]"
            >
              <Download className="h-3.5 w-3.5 text-[#ff7a18] transition-transform duration-200 group-hover:translate-y-[1px]" />
              <span>{resumeData.label}</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navigation;
