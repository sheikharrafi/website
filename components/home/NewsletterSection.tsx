"use client";

import { useState, FormEvent } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";

type FormStatus = "idle" | "loading" | "success" | "error";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");

    // Client-side validation
    if (!email.trim()) {
      setStatus("error");
      setErrorMessage("Please enter your email address.");
      return;
    }

    if (!validateEmail(email)) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
        setErrorMessage(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please try again later.");
    }
  };

  return (
    <ScrollReveal>
      <section id="newsletter" className="py-16 px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/80 via-indigo-600 to-purple-900">
        {/* Decorative star elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[10%] left-[8%] w-1 h-1 bg-white rounded-full opacity-60 animate-pulse" />
          <div className="absolute top-[20%] right-[12%] w-1.5 h-1.5 bg-white rounded-full opacity-40 animate-pulse" />
          <div className="absolute bottom-[25%] left-[15%] w-0.5 h-0.5 bg-white rounded-full opacity-70 animate-pulse" />
          <div className="absolute top-[40%] right-[25%] w-1 h-1 bg-white rounded-full opacity-50 animate-pulse" />
          <div className="absolute bottom-[15%] right-[8%] w-1 h-1 bg-white rounded-full opacity-60 animate-pulse" />
          <div className="absolute top-[60%] left-[30%] w-0.5 h-0.5 bg-white rounded-full opacity-40 animate-pulse" />
          <div className="absolute top-[15%] left-[50%] w-1 h-1 bg-white rounded-full opacity-30 animate-pulse" />
          <div className="absolute bottom-[40%] right-[40%] w-0.5 h-0.5 bg-white rounded-full opacity-50 animate-pulse" />
        </div>

        {/* Radial gradient overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.05),transparent_60%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(139,92,246,0.2),transparent_60%)] pointer-events-none" />

        {/* Content */}
        <div className="relative section-container py-12 sm:py-16 text-center">
          {/* Label */}
          <p className="text-white/90 text-xs sm:text-sm font-semibold uppercase tracking-widest mb-3">
            STAY CURIOUS 🚀
          </p>

          {/* Heading */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
            Get new insights in your inbox
          </h2>

          {/* Description */}
          <p className="text-white/70 text-base sm:text-lg max-w-lg mx-auto mb-8">
            Join my newsletter for weekly articles, book recommendations, and
            science + tech insights.
          </p>

          {/* Form or success state */}
          {status === "success" ? (
            <div className="flex items-center justify-center gap-2 text-green-300">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span className="text-base font-medium">
                Thanks for subscribing!
              </span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="max-w-md mx-auto"
              noValidate
            >
              <div className="flex flex-col sm:flex-row gap-3">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === "error") {
                      setStatus("idle");
                      setErrorMessage("");
                    }
                  }}
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-3 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/40 focus:border-transparent transition-all"
                  disabled={status === "loading"}
                  aria-describedby={errorMessage ? "newsletter-error" : undefined}
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="px-6 py-3 rounded-lg bg-white text-purple-900 font-semibold hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-white/60 focus:ring-offset-2 focus:ring-offset-purple-700 transition-all disabled:opacity-70 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  {status === "loading" ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg
                        className="animate-spin w-4 h-4"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                      </svg>
                      Subscribing...
                    </span>
                  ) : (
                    "Subscribe"
                  )}
                </button>
              </div>

              {/* Error message */}
              {status === "error" && errorMessage && (
                <p
                  id="newsletter-error"
                  className="mt-3 text-sm text-red-300"
                  role="alert"
                >
                  {errorMessage}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
    </ScrollReveal>
  );
}
