import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";
import { Atom, Brain, Rocket, Code, BookOpen, Microscope } from "lucide-react";

export const metadata: Metadata = {
  title: "About Me - Curious Mind",
  description:
    "Learn more about the person behind Curious Mind. A science and technology enthusiast exploring the frontiers of human knowledge.",
};

const interests = [
  { name: "Quantum Physics", icon: Atom },
  { name: "Artificial Intelligence", icon: Brain },
  { name: "Space Exploration", icon: Rocket },
  { name: "Software Engineering", icon: Code },
  { name: "Science Communication", icon: BookOpen },
  { name: "Biotechnology", icon: Microscope },
];

const skills = [
  "TypeScript / JavaScript",
  "React & Next.js",
  "Python",
  "Data Science",
  "Technical Writing",
  "Scientific Research",
  "Web Development",
  "Machine Learning",
];

export default function AboutPage() {
  return (
    <section className="py-20">
      <div className="section-container">
        {/* Page Header */}
        <div className="mb-12">
          <p className="text-primary text-xs sm:text-sm font-semibold uppercase tracking-widest mb-2">
            ABOUT ME
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">
            Hello, I&apos;m{" "}
            <span className="text-gradient-purple">{siteConfig.author.name}</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Bio Section */}
            <div className="card-base p-6 sm:p-8 hover:transform-none">
              <h2 className="text-xl font-bold text-text-primary mb-4">About Me</h2>
              <div className="space-y-4 text-text-secondary leading-relaxed">
                <p>
                  {siteConfig.author.bio}
                </p>
                <p>
                  I started Curious Mind as a place to share my fascination with
                  the world of science and technology. From the smallest quantum
                  particles to the vastness of space, I believe understanding our
                  universe is one of the most exciting endeavors of our time.
                </p>
                <p>
                  Through this blog, I aim to make complex topics accessible and
                  engaging. Whether you&apos;re a fellow scientist, a student, or
                  simply someone who loves learning, I hope you find something
                  here that sparks your curiosity.
                </p>
              </div>
            </div>

            {/* Interests Section */}
            <div className="card-base p-6 sm:p-8 hover:transform-none">
              <h2 className="text-xl font-bold text-text-primary mb-6">My Interests</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {interests.map((interest) => {
                  const IconComponent = interest.icon;
                  return (
                    <div
                      key={interest.name}
                      className="flex items-center gap-3 p-3 rounded-lg bg-background border border-white/5"
                    >
                      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
                        <IconComponent size={20} className="text-primary" />
                      </div>
                      <span className="text-sm font-medium text-text-primary">
                        {interest.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Avatar Card */}
            <div className="card-base p-6 text-center hover:transform-none">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-primary-hover mx-auto mb-4 flex items-center justify-center">
                <span className="text-3xl font-bold text-white">
                  {siteConfig.author.name.charAt(0)}
                </span>
              </div>
              <h3 className="text-lg font-bold text-text-primary mb-1">
                {siteConfig.author.name}
              </h3>
              <p className="text-text-muted text-sm">
                Science & Tech Enthusiast
              </p>
            </div>

            {/* Skills Section */}
            <div className="card-base p-6 hover:transform-none">
              <h2 className="text-lg font-bold text-text-primary mb-4">
                Skills & Tools
              </h2>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-medium px-3 py-1.5 rounded-full bg-primary/10 text-primary-light border border-primary/20"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
