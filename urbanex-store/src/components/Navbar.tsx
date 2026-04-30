"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { Menu, Search, ShoppingBag, User } from "lucide-react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Watches", href: "/watches" },
  { label: "Sneakers", href: "/sneakers" },
  { label: "Collections", href: "/#collections" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const { scrollY } = useScroll();
  const backgroundColor = useTransform(scrollY, [0, 120], ["rgba(15, 15, 15, 0)", "rgba(15, 15, 15, 0.72)"]);
  const borderColor = useTransform(scrollY, [0, 120], ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.08)"]);
  const paddingY = useTransform(scrollY, [0, 120], [22, 14]);
  const boxShadow = useTransform(scrollY, [0, 120], ["0 0 0 rgba(0,0,0,0)", "0 10px 40px rgba(0,0,0,0.24)"]);

  return (
    <motion.nav
      style={{ backgroundColor, borderColor, paddingTop: paddingY, paddingBottom: paddingY, boxShadow }}
      className="fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_top_right,rgba(111,60,255,0.18),transparent_30%)] before:opacity-70"
    >
      <div className="container-shell relative flex items-center justify-between gap-6">
        <Link href="/" className="text-lg font-semibold uppercase tracking-[0.55em] text-white sm:text-xl">
          Urbanex
        </Link>

        <div className="hidden items-center gap-8 text-[11px] font-medium uppercase tracking-[0.4em] text-white/65 md:flex">
          {navItems.map((item) => (
            <Link key={item.label} href={item.href} className="transition-colors duration-300 hover:text-[var(--violet-soft)]">
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4 text-white">
          <button aria-label="Search" data-cursor="hover" className="transition-colors duration-300 hover:text-[var(--violet-soft)]">
            <Search className="h-5 w-5" strokeWidth={1.75} />
          </button>
          <button aria-label="Account" data-cursor="hover" className="hidden transition-colors duration-300 hover:text-[var(--violet-soft)] sm:block">
            <User className="h-5 w-5" strokeWidth={1.75} />
          </button>
          <button aria-label="Cart" data-cursor="hover" className="relative transition-colors duration-300 hover:text-[var(--violet-soft)]">
            <ShoppingBag className="h-5 w-5" strokeWidth={1.75} />
            <span className="absolute -right-2 -top-2 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--accent)] px-1 text-[10px] font-bold text-black">
              0
            </span>
          </button>
          <button aria-label="Menu" data-cursor="hover" className="transition-colors duration-300 hover:text-[var(--violet-soft)] md:hidden">
            <Menu className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
