"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Atom, Menu } from "lucide-react";
import { siteConfig } from "@/lib/config";
import MobileNav from "./MobileNav";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="w-full sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-elevated/50">
      <nav className="section-container flex items-center justify-between py-4">
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-2 group">
          <Atom className="w-7 h-7 text-primary group-hover:text-primary-light transition-colors" />
          <div className="flex flex-col">
            <span className="text-text-primary font-bold text-lg leading-tight">
              {siteConfig.title}
            </span>
            <span className="text-text-muted text-[10px] tracking-widest uppercase leading-tight">
              {siteConfig.subtitle}
            </span>
          </div>
        </Link>

        {/* Navigation Links - Hidden on mobile */}
        <ul className="hidden md:flex items-center gap-6">
          {siteConfig.navigation.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`text-sm transition-colors duration-200 ${
                  isActive(link.href)
                    ? "text-primary font-semibold"
                    : "text-text-secondary font-medium hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right side: Subscribe button + Mobile hamburger */}
        <div className="flex items-center gap-3">
          {/* Subscribe Button - Hidden on mobile */}
          <Link
            href="#newsletter"
            className="hidden md:inline-flex btn-base btn-primary text-sm px-5 py-2.5 rounded-lg"
          >
            Subscribe
          </Link>

          {/* Mobile Hamburger Menu Icon */}
          <button
            className="md:hidden p-2 text-text-secondary hover:text-text-primary transition-colors"
            aria-label="Open navigation menu"
            onClick={() => setIsOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <MobileNav isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </header>
  );
}
