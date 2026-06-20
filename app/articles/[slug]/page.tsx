import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { getAllArticles, getArticleBySlug } from "@/lib/articles";
import { formatDate } from "@/lib/utils";
import ArticleContent from "@/components/articles/ArticleContent";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const articles = getAllArticles();
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Article Not Found - Curious Mind",
    };
  }

  const articleUrl = `https://curiousmind.blog/articles/${article.slug}`;

  return {
    title: `${article.title} - Curious Mind`,
    description: article.description,
    openGraph: {
      title: article.title,
      description: article.description,
      url: articleUrl,
      siteName: "Curious Mind",
      type: "article",
      publishedTime: article.publishedDate,
      authors: ["Curious Mind"],
      images: [
        {
          url: `https://curiousmind.blog${article.coverImage}`,
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <article className="py-12 sm:py-20">
      <div className="section-container max-w-4xl">
        {/* Category Badge */}
        <span
          className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium mb-4"
          style={{
            backgroundColor: `${article.category.color}20`,
            color: article.category.color,
          }}
        >
          {article.category.name}
        </span>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-4 leading-tight">
          {article.title}
        </h1>

        {/* Date & Reading Time */}
        <div className="flex items-center gap-3 text-sm text-text-muted mb-8">
          <time dateTime={article.publishedDate}>
            {formatDate(article.publishedDate)}
          </time>
          <span className="w-1 h-1 rounded-full bg-text-muted" />
          <span>{article.readingTime} min read</span>
        </div>

        {/* Cover Image */}
        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden mb-10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-surface to-elevated" />
          <Image
            src={article.coverImage}
            alt={article.title}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 80vw, 900px"
          />
        </div>

        {/* MDX Content */}
        <ArticleContent content={article.content} />
      </div>
    </article>
  );
}
