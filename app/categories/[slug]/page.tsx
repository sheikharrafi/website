import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllCategories, getCategoryBySlug, getArticlesByCategory } from "@/lib/categories";
import { formatDate } from "@/lib/utils";
import ArticleCard from "@/components/articles/ArticleCard";
import { Atom, Bot, Rocket, Dna, Code, Leaf, type LucideProps } from "lucide-react";

const iconMap: Record<string, React.ComponentType<LucideProps>> = {
  Atom,
  Bot,
  Rocket,
  Dna,
  Code,
  Leaf,
};

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const categories = getAllCategories();
  return categories.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return {
      title: "Category Not Found - Curious Mind",
    };
  }

  return {
    title: `${category.name} Articles - Curious Mind`,
    description: `Browse all articles about ${category.name}. ${category.description}`,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const articles = getArticlesByCategory(slug);
  const IconComponent = iconMap[category.icon] || Atom;

  return (
    <section className="py-20">
      <div className="section-container">
        {/* Category Header */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <div
              className="flex items-center justify-center w-16 h-16 rounded-xl"
              style={{ backgroundColor: `${category.color}20` }}
            >
              <IconComponent size={32} color={category.color} />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-text-primary">
                {category.name}
              </h1>
              <p className="text-text-muted text-sm mt-1">
                {articles.length > 0 ? articles.length : category.articleCount} Articles
              </p>
            </div>
          </div>
          <p className="text-text-muted text-base sm:text-lg max-w-2xl">
            {category.description}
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
          <div className="text-center py-16 card-base">
            <p className="text-text-muted text-lg mb-2">
              No articles in this category yet.
            </p>
            <p className="text-text-muted text-sm">
              Check back soon for new content about {category.name}!
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
