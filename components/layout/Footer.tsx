import Link from "next/link";
import { Atom, Mail } from "lucide-react";
import { siteConfig } from "@/lib/config";

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 4l11.733 16h4.267l-11.733-16z" />
      <path d="M4 20l6.768-6.768m2.46-2.46L20 4" />
    </svg>
  );
}

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Footer() {
  const legalLinks = [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Use", href: "/terms" },
    { label: "Sitemap", href: "/sitemap.xml" },
  ];

  return (
    <footer className="w-full border-t border-elevated/50 bg-surface/30">
      <div className="section-container py-10">
        {/* Three-column layout on desktop, stacked on mobile */}
        <div className="flex flex-col items-center gap-8 md:flex-row md:items-center md:justify-between">
          {/* Left: Logo section */}
          <div className="flex items-center gap-2">
            <Atom className="w-6 h-6 text-primary" />
            <div className="flex flex-col">
              <span className="text-text-primary font-bold text-base leading-tight">
                {siteConfig.title}
              </span>
              <span className="text-text-muted text-[9px] tracking-widest uppercase leading-tight">
                {siteConfig.subtitle}
              </span>
            </div>
          </div>

          {/* Center: Copyright + Legal links */}
          <div className="flex flex-col items-center gap-2">
            <p className="text-text-muted text-sm">
              &copy; 2024 {siteConfig.title}. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              {legalLinks.map((link, index) => (
                <span key={link.href} className="flex items-center gap-4">
                  <Link
                    href={link.href}
                    className="text-text-muted text-sm hover:text-primary transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                  {index < legalLinks.length - 1 && (
                    <span className="text-text-muted/50">|</span>
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Social icons */}
          <div className="flex items-center gap-4">
            <a
              href={siteConfig.socialLinks.twitter}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow on Twitter"
              className="text-text-muted hover:text-primary transition-colors duration-200"
            >
              <TwitterIcon className="w-5 h-5" />
            </a>
            <a
              href={siteConfig.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View GitHub profile"
              className="text-text-muted hover:text-primary transition-colors duration-200"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
            <a
              href={siteConfig.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Connect on LinkedIn"
              className="text-text-muted hover:text-primary transition-colors duration-200"
            >
              <LinkedinIcon className="w-5 h-5" />
            </a>
            <a
              href={siteConfig.socialLinks.email}
              aria-label="Send an email"
              className="text-text-muted hover:text-primary transition-colors duration-200"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
