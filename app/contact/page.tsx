"use client";

import { useState } from "react";
import { siteConfig } from "@/lib/config";
import { Mail, Send } from "lucide-react";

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

const socialLinks = [
  {
    name: "Twitter",
    href: siteConfig.socialLinks.twitter,
    icon: TwitterIcon,
    label: "@curiousmind",
  },
  {
    name: "GitHub",
    href: siteConfig.socialLinks.github,
    icon: GithubIcon,
    label: "curiousmind",
  },
  {
    name: "LinkedIn",
    href: siteConfig.socialLinks.linkedin,
    icon: LinkedinIcon,
    label: "curiousmind",
  },
  {
    name: "Email",
    href: siteConfig.socialLinks.email,
    icon: Mail,
    label: siteConfig.author.email,
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // UI-only form - simulate submission
    setStatus("success");
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setStatus("idle"), 3000);
  };

  return (
    <section className="py-20">
      <div className="section-container">
        {/* Page Header */}
        <div className="mb-12">
          <p className="text-primary text-xs sm:text-sm font-semibold uppercase tracking-widest mb-2">
            CONTACT
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">
            Get in <span className="text-gradient-purple">Touch</span>
          </h1>
          <p className="text-text-muted text-base sm:text-lg max-w-2xl">
            Have a question, want to collaborate, or just want to say hello?
            Feel free to reach out through any of the channels below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div className="card-base p-6 sm:p-8 hover:transform-none">
            <h2 className="text-xl font-bold text-text-primary mb-6">
              Send a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-text-secondary mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                  className="w-full px-4 py-3 rounded-lg bg-background border border-white/10 text-text-primary placeholder:text-text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="Your name"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-text-secondary mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                  className="w-full px-4 py-3 rounded-lg bg-background border border-white/10 text-text-primary placeholder:text-text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="your@email.com"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-text-secondary mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg bg-background border border-white/10 text-text-primary placeholder:text-text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors resize-none"
                  placeholder="Your message..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="btn-base btn-primary w-full gap-2 text-sm sm:text-base py-3"
              >
                <Send size={16} />
                Send Message
              </button>

              {/* Status Messages */}
              {status === "success" && (
                <p className="text-green-400 text-sm text-center">
                  Message sent successfully! I&apos;ll get back to you soon.
                </p>
              )}
              {status === "error" && (
                <p className="text-red-400 text-sm text-center">
                  Something went wrong. Please try again.
                </p>
              )}
            </form>
          </div>

          {/* Social Links & Info */}
          <div className="space-y-6">
            {/* Social Links Card */}
            <div className="card-base p-6 sm:p-8 hover:transform-none">
              <h2 className="text-xl font-bold text-text-primary mb-6">
                Connect With Me
              </h2>
              <div className="space-y-4">
                {socialLinks.map((social) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-3 rounded-lg bg-background border border-white/5 hover:border-primary/50 transition-colors group"
                    >
                      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <IconComponent className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-text-primary">
                          {social.name}
                        </p>
                        <p className="text-xs text-text-muted">
                          {social.label}
                        </p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Info Card */}
            <div className="card-base p-6 sm:p-8 hover:transform-none">
              <h2 className="text-lg font-bold text-text-primary mb-3">
                Response Time
              </h2>
              <p className="text-text-muted text-sm leading-relaxed">
                I typically respond within 24-48 hours. For urgent matters,
                reaching out via Twitter DM usually gets the fastest response.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
