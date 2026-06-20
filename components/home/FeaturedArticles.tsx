import Link from "next/link";
import ArticleCard from "@/components/articles/ArticleCard";
import { featuredArticles } from "@/lib/data/featured-articles";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function FeaturedArticles() {
  return (
    <ScrollReveal>
      <section className="py-20">
        <div className="section-container">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <p className="text-primary text-xs sm:text-sm font-semibold uppercase tracking-widest mb-2">
                FEATURED ARTICLES
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold">
                Latest from the{" "}
                <span className="text-gradient-purple">Lab</span>
              </h2>
            </div>
            <Link
              href="/articles"
              className="text-sm font-medium text-primary-light hover:text-primary transition-colors duration-200"
            >
              View all articles &rarr;
            </Link>
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredArticles.map((article) => (
              <ArticleCard
                key={article.id}
                title={article.title}
                description={article.description}
                category={article.category}
                coverImage={article.coverImage}
                date={article.publishedDate}
                readingTime={article.readingTime}
                slug={article.slug}
              />
            ))}
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}
