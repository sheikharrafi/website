"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative min-h-[calc(100vh-80px)] flex items-center overflow-hidden">
      {/* Left sidebar pagination dots */}
      <div className="hidden lg:flex absolute left-6 xl:left-10 top-1/2 -translate-y-1/2 flex-col gap-6 z-10">
        {["01", "02", "03"].map((num, index) => (
          <button
            key={num}
            className={`text-xs font-mono transition-colors duration-200 ${
              index === 0
                ? "text-primary font-semibold"
                : "text-text-muted hover:text-text-secondary"
            }`}
            aria-label={`Go to slide ${num}`}
          >
            {num}
          </button>
        ))}
      </div>

      <div className="section-container w-full">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          {/* Left side - Text content */}
          <motion.div
            className="flex-1 lg:max-w-[55%] text-center lg:text-left z-10"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Welcome label */}
            <motion.p
              className="text-primary text-xs sm:text-sm font-semibold uppercase tracking-widest mb-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              WELCOME TO MY BLOG
            </motion.p>

            {/* Main heading */}
            <motion.h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-bold leading-tight mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              Exploring Ideas.{" "}
              <br className="hidden sm:block" />
              Understanding the{" "}
              <span className="text-gradient-purple">Future.</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              className="text-text-muted text-base sm:text-lg max-w-lg mx-auto lg:mx-0 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              Thoughts, discoveries, and deep dives into the science and
              technology shaping tomorrow.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
            >
              <Link
                href="/articles"
                className="btn-base btn-primary text-base px-6 py-3"
              >
                Latest Articles &rarr;
              </Link>
              <Link
                href="/about"
                className="btn-base btn-outline text-base px-6 py-3"
              >
                About Me
              </Link>
            </motion.div>
          </motion.div>

          {/* Right side - Hero Image */}
          <motion.div
            className="hidden md:flex flex-1 lg:max-w-[45%] items-center justify-center relative"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          >
            <div className="relative w-full aspect-square max-w-md lg:max-w-lg rounded-full overflow-hidden">
              {/* Gradient placeholder background for the hero image */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-indigo-900/30 rounded-full" />
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Star/space decorative elements */}
                <div className="absolute inset-0">
                  <div className="absolute top-[15%] left-[20%] w-1 h-1 bg-white rounded-full opacity-70 animate-pulse" />
                  <div className="absolute top-[30%] right-[25%] w-1.5 h-1.5 bg-primary-light rounded-full opacity-60 animate-pulse" />
                  <div className="absolute bottom-[35%] left-[35%] w-1 h-1 bg-white rounded-full opacity-50 animate-pulse" />
                  <div className="absolute top-[55%] right-[15%] w-0.5 h-0.5 bg-white rounded-full opacity-80 animate-pulse" />
                  <div className="absolute bottom-[20%] right-[30%] w-1 h-1 bg-primary rounded-full opacity-60 animate-pulse" />
                  <div className="absolute top-[10%] right-[40%] w-0.5 h-0.5 bg-white rounded-full opacity-40 animate-pulse" />
                  <div className="absolute bottom-[45%] left-[15%] w-1 h-1 bg-primary-light rounded-full opacity-50 animate-pulse" />
                </div>
              </div>
              {/* Next.js Image - will show once actual image exists */}
              <Image
                src="/images/hero-space.jpg"
                alt="Space and Earth - representing science and technology exploration"
                fill
                className="object-cover rounded-full"
                priority
                sizes="(max-width: 768px) 0vw, (max-width: 1024px) 40vw, 45vw"
                onError={(e) => {
                  // Hide the image on error so the gradient placeholder shows through
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
              {/* Overlay glow effect */}
              <div className="absolute inset-0 rounded-full ring-1 ring-primary/20" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Background decorative gradient */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-indigo-600/5 rounded-full blur-3xl" />
      </div>
    </section>
  );
}
