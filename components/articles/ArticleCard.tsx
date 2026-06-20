"use client";

import Link from "next/link";
import Image from "next/image";

interface ArticleCardProps {
  title: string;
  description: string;
  category: {
    name: string;
    color: string;
  };
  coverImage: string;
  date: string;
  readingTime: string;
  slug: string;
}

export default function ArticleCard({
  title,
  description,
  category,
  coverImage,
  date,
  readingTime,
  slug,
}: ArticleCardProps) {
  return (
    <Link href={`/articles/${slug}`} className="block group">
      <article className="card-base h-full flex flex-col overflow-hidden">
        {/* Cover Image */}
        <div className="relative w-full aspect-[16/10] overflow-hidden">
          {/* Gradient placeholder */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-surface to-elevated" />
          <Image
            src={coverImage}
            alt={title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 p-5">
          {/* Category Badge */}
          <span
            className="inline-flex items-center self-start rounded-full px-3 py-1 text-xs font-medium mb-3"
            style={{
              backgroundColor: `${category.color}20`,
              color: category.color,
            }}
          >
            {category.name}
          </span>

          {/* Title */}
          <h3 className="text-lg font-bold text-text-primary mb-2 line-clamp-2 group-hover:text-primary-light transition-colors duration-200">
            {title}
          </h3>

          {/* Description */}
          <p className="text-text-muted text-sm leading-relaxed mb-4 line-clamp-2 flex-1">
            {description}
          </p>

          {/* Date & Reading Time */}
          <div className="flex items-center gap-3 text-xs text-text-muted mt-auto pt-3 border-t border-white/5">
            <span>{date}</span>
            <span className="w-1 h-1 rounded-full bg-text-muted" />
            <span>{readingTime}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
