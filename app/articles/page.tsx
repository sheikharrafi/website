import type { Metadata } from "next";
import { getAllArticles } from "@/lib/articles";
import { formatDate } from "@/lib/utils";
import ArticleCard from "@/components/articles/ArticleCard";

export const metadata: Metadata = {
  title: "All Articles - Curious Mind",
  description:
    "Browse all articles on science, technology, physics, AI, space, and more. Deep dives into the topics shaping our future.",
};

export default function ArticlesPage() {
  const articles = getAllArticles();

  return (
    <section className="py-20">
      <div className="section-container">
        {/* Page Header */}
        <div className="mb-12">
          <p className="text-primary text-xs sm:text-sm font-semibold uppercase tracking-widest mb-2">
            BLOG
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">
            All <span className="text-gradient-purple">Articles</span>
          </h1>
          <p className="text-text-muted text-base sm:text-lg max-w-2xl">
            Thoughts, discoveries, and deep dives into the science and
            technology shaping tomorrow.
          </p>
        </div>

        {/* Articles Grid */}
        {articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <ArticleCard
                key={article.id}
                title={article.title}
                description={article.description}
                category={article.category}
                coverImage={article.coverImage}
                date={formatDate(article.publishedDate)}
                readingTime={`${article.readingTime} min read`}
                slug={article.slug}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-text-muted text-lg">
              No articles yet. Check back soon!
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
