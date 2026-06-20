import type { Metadata } from "next";
import Link from "next/link";
import { getAllCategories } from "@/lib/categories";
import { Atom, Bot, Rocket, Dna, Code, Leaf, type LucideProps } from "lucide-react";

export const metadata: Metadata = {
  title: "Categories - Curious Mind",
  description:
    "Browse all topics covered on Curious Mind. Explore articles on Physics, AI & Robotics, Space, Biotechnology, Programming, and Sustainability.",
};

const iconMap: Record<string, React.ComponentType<LucideProps>> = {
  Atom,
  Bot,
  Rocket,
  Dna,
  Code,
  Leaf,
};

export default function CategoriesPage() {
  const categories = getAllCategories();

  return (
    <section className="py-20">
      <div className="section-container">
        {/* Page Header */}
        <div className="mb-12">
          <p className="text-primary text-xs sm:text-sm font-semibold uppercase tracking-widest mb-2">
            CATEGORIES
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">
            Browse <span className="text-gradient-purple">Topics</span>
          </h1>
          <p className="text-text-muted text-base sm:text-lg max-w-2xl">
            Explore articles organized by category. From quantum physics to
            sustainable technology, find topics that spark your curiosity.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const IconComponent = iconMap[category.icon] || Atom;

            return (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className="group block"
              >
                <div className="card-base p-6 h-full flex flex-col">
                  {/* Icon & Count */}
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className="flex items-center justify-center w-14 h-14 rounded-xl transition-colors duration-200"
                      style={{ backgroundColor: `${category.color}20` }}
                    >
                      <IconComponent size={28} color={category.color} />
                    </div>
                    <span className="text-xs font-medium text-text-muted bg-elevated px-3 py-1 rounded-full">
                      {category.articleCount} Articles
                    </span>
                  </div>

                  {/* Name */}
                  <h2 className="text-xl font-bold text-text-primary mb-2 group-hover:text-primary-light transition-colors duration-200">
                    {category.name}
                  </h2>

                  {/* Description */}
                  <p className="text-text-muted text-sm leading-relaxed flex-1">
                    {category.description}
                  </p>

                  {/* Arrow indicator */}
                  <div className="mt-4 pt-4 border-t border-white/5">
                    <span className="text-sm text-primary font-medium group-hover:translate-x-1 inline-block transition-transform duration-200">
                      View articles →
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
