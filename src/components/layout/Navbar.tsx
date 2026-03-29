"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/Button";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/galerie", label: "Galerie" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-brand-black/95 backdrop-blur-md shadow-lg shadow-black/30"
            : "bg-transparent"
        )}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="BarberShop Nanterre — Accueil">
            <Image
              src="/icons/logo-lion.svg"
              alt="Logo BarberShop"
              width={36}
              height={36}
              className="w-9 h-9"
            />
            <span className="font-bebas text-xl tracking-widest text-brand-cream">
              BarberShop
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-8" role="list">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={cn(
                    "font-montserrat text-sm font-semibold tracking-wide transition-colors duration-200 relative pb-0.5",
                    pathname === href
                      ? "text-brand-gold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-px after:bg-brand-gold"
                      : "text-brand-cream/80 hover:text-brand-cream"
                  )}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <Link href="/reservation" className={buttonVariants({ variant: "primary", size: "sm" })}>
              Réserver
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden text-brand-cream p-2 -mr-2 min-h-[44px] min-w-[44px] flex items-center justify-center"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              key="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-brand-black border-l border-brand-border flex flex-col pt-20 px-6 pb-8 lg:hidden"
            >
              <ul className="flex flex-col gap-1 flex-1" role="list">
                {navLinks.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className={cn(
                        "block py-3 font-montserrat font-semibold text-lg tracking-wide border-b border-brand-border/50 transition-colors duration-200",
                        pathname === href
                          ? "text-brand-gold"
                          : "text-brand-cream/80 hover:text-brand-cream"
                      )}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/reservation"
                className={buttonVariants({ variant: "primary", size: "lg", className: "w-full mt-6" })}
              >
                Réserver maintenant
              </Link>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
