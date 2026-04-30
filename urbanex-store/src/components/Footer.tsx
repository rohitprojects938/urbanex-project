import Link from "next/link";
import { Instagram, Send, Twitter } from "lucide-react";

const footerColumns = [
  {
    title: "Shop",
    links: [
      { href: "/watches", label: "Watches" },
      { href: "/sneakers", label: "Sneakers" },
      { href: "/product/watch-rolex-land-dweller", label: "Best Sellers" },
    ],
  },
  {
    title: "Support",
    links: [
      { href: "/about", label: "Brand Care" },
      { href: "/about", label: "Shipping" },
      { href: "/about", label: "Returns" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/", label: "Home" },
      { href: "/about", label: "About" },
      { href: "/about", label: "Privacy" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/8 bg-[#0c0c0c]">
      <div className="container-shell grid gap-12 py-16 lg:grid-cols-[1.15fr_0.85fr_0.85fr_1.1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.45em] text-white">Urbanex</p>
          <p className="mt-5 max-w-sm text-sm leading-7 text-[var(--muted)]">
            Precision, pace, and modern luxury curated into a single storefront for collectors with discerning taste.
          </p>
          <div className="mt-8 flex gap-3 text-[var(--accent-light)]">
            <span className="rounded-full border border-white/10 p-3"><Instagram className="h-4 w-4" /></span>
            <span className="rounded-full border border-white/10 p-3"><Twitter className="h-4 w-4" /></span>
            <span className="rounded-full border border-white/10 p-3"><Send className="h-4 w-4" /></span>
          </div>
        </div>

        {footerColumns.map((column) => (
          <div key={column.title}>
            <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">{column.title}</p>
            <div className="mt-5 space-y-4 text-sm text-[var(--muted)]">
              {column.links.map((link) => (
                <Link key={link.label} href={link.href} className="block transition-colors duration-300 hover:text-white">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        ))}

        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">Newsletter</p>
          <p className="mt-5 max-w-sm text-sm leading-7 text-[var(--muted)]">
            Join the Urbanex private list for new drops, limited releases, and concierge access.
          </p>
          <div className="mt-6 flex rounded-full border border-white/10 bg-white/4 p-1">
            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-transparent px-4 text-sm text-white outline-none placeholder:text-white/30"
            />
            <button className="rounded-full bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-black transition duration-300 hover:bg-[var(--accent)]">
              Join
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
