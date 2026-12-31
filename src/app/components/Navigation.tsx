import { Menu, X } from "lucide-react";
import { useState } from "react";
import apcLogo from "../../imports/apc_logo.png";
import nciLogo from "../../imports/logo-nci-removebg.png";
import type { PageType } from "../types/navigation";

interface NavigationProps {
  onNavigate: (page: PageType) => void;
  currentPage: PageType;
}

// An item either routes inside the app or links out, never both.
type NavItem =
  | { label: string; page: PageType }
  | { label: string; href: string };

const navItems: NavItem[] = [
  { label: "People", page: "people" },
  { label: "PI", page: "pi" },
  { label: "Portfolio", page: "portfolio" },
  { label: "Blog/Substack", href: "https://apcresearch.substack.com" },
  { label: "Contact", page: "contact" },
];

export function Navigation({ onNavigate, currentPage }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleInternalNavigation = (page: PageType) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
  };

  const isActive = (item: NavItem) =>
    "page" in item && currentPage === item.page;

  return (
    <nav className="sticky top-0 z-50 bg-white border-b">
      <div className="page-container">

        <div className="flex items-center justify-between h-20">

          {/* Logos */}
          <button
            type="button"
            aria-label="Go to APC Research homepage"
            className="flex items-center gap-2 cursor-pointer flex-shrink-0"
            onClick={() => onNavigate("home")}
          >
            <img
              src={nciLogo}
              alt="Nano Center Indonesia"
              className="h-14 w-auto"
            />

            <div className="w-px h-8 bg-gray-300 mx-1"></div>

            <img
              src={apcLogo}
              alt="APC Research"
              className="h-14 w-auto"
            />
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-7">

            {navItems.map((item) => {
              const className = `relative font-medium transition-colors duration-300 ${
                isActive(item)
                  ? "text-secondary"
                  : "text-primary hover:text-secondary"
              }`;

              if ("href" in item) {
                return (
                  <a key={item.label} href={item.href} className={className}>
                    {item.label}
                    {isActive(item) && (
                      <span className="absolute left-0 -bottom-2 h-[2px] w-full rounded-full bg-secondary" />
                    )}
                  </a>
                );
              }

              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleInternalNavigation(item.page)}
                  className={className}
                >
                  {item.label}
                  {isActive(item) && (
                    <span className="absolute left-0 -bottom-2 h-[2px] w-full rounded-full bg-secondary" />
                  )}
                </button>
              );
            })}

            {/* Publications */}
            <button
              type="button"
              onClick={() => handleInternalNavigation("publications")}
              aria-current={currentPage === "publications" ? "page" : undefined}
              className={`btn ${currentPage === "publications" ? "bg-primary" : ""}`}
            >
              Publications
            </button>

          </div>

          {/* Mobile Menu */}
          <button
            type="button"
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            className="lg:hidden p-2 rounded-lg"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>

        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div id="mobile-navigation" className="lg:hidden border-t bg-white">

          {navItems.map((item) => {
            const className = `block w-full text-left px-4 sm:px-6 py-4 transition ${
              isActive(item)
                ? "bg-muted text-secondary"
                : "text-primary hover:bg-muted"
            }`;

            if ("href" in item) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={className}
                >
                  {item.label}
                </a>
              );
            }

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleInternalNavigation(item.page)}
                className={className}
              >
                {item.label}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => handleInternalNavigation("publications")}
            className={`block w-full text-left px-4 sm:px-6 py-4 text-secondary font-semibold hover:bg-muted ${
              currentPage === "publications" ? "bg-muted" : ""
            }`}
          >
            Publications
          </button>

        </div>
      )}
    </nav>
  );
}
