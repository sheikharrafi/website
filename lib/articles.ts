import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import readingTime from 'reading-time';
import { categories } from './data/categories';
import type { Article, ArticleFrontmatter, CategoryRef } from './types';

const ARTICLES_DIRECTORY = path.join(process.cwd(), 'content/articles');

/**
 * Gets the CategoryRef object for a given category slug
 */
function getCategoryRef(categorySlug: string): CategoryRef {
  const category = categories.find((cat) => cat.slug === categorySlug);
  if (category) {
    return {
      id: category.id,
      name: category.name,
      slug: category.slug,
      color: category.color,
    };
  }
  // Fallback for unknown categories
  return {
    id: 'unknown',
    name: categorySlug,
    slug: categorySlug,
    color: '#94A3B8',
  };
}

/**
 * Gets all articles from the content/articles directory
 * Parses frontmatter, calculates reading time, and sorts by date (newest first)
 * @returns Array of Article objects sorted by date descending
 */
export function getAllArticles(): Article[] {
  // Handle case where content directory doesn't exist
  if (!fs.existsSync(ARTICLES_DIRECTORY)) {
    return [];
  }

  const fileNames = fs.readdirSync(ARTICLES_DIRECTORY);
  const mdxFiles = fileNames.filter((file) => file.endsWith('.mdx'));

  const articles: Article[] = mdxFiles.map((fileName) => {
    const slug = fileName.replace(/\.mdx$/, '');
    const filePath = path.join(ARTICLES_DIRECTORY, fileName);
    const fileContents = fs.readFileSync(filePath, 'utf8');

    const { data, content } = matter(fileContents);
    const frontmatter = data as ArticleFrontmatter;

    const readTime = readingTime(content);

    return {
      id: slug,
      slug,
      title: frontmatter.title,
      description: frontmatter.description,
      content,
      category: getCategoryRef(frontmatter.category),
      coverImage: frontmatter.coverImage,
      publishedDate: frontmatter.date,
      readingTime: Math.ceil(readTime.minutes),
      tags: frontmatter.tags || [],
      featured: frontmatter.featured || false,
    };
  });

  // Sort by date, newest first
  return articles.sort((a, b) => {
    return new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime();
  });
}

/**
 * Gets a single article by its slug
 * @param slug - The URL slug of the article (filename without .mdx extension)
 * @returns Article object with full MDX content, or null if not found
 */
export function getArticleBySlug(slug: string): Article | null {
  if (!fs.existsSync(ARTICLES_DIRECTORY)) {
    return null;
  }

  const filePath = path.join(ARTICLES_DIRECTORY, `${slug}.mdx`);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const fileContents = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(fileContents);
  const frontmatter = data as ArticleFrontmatter;

  const readTime = readingTime(content);

  return {
    id: slug,
    slug,
    title: frontmatter.title,
    description: frontmatter.description,
    content,
    category: getCategoryRef(frontmatter.category),
    coverImage: frontmatter.coverImage,
    publishedDate: frontmatter.date,
    readingTime: Math.ceil(readTime.minutes),
    tags: frontmatter.tags || [],
    featured: frontmatter.featured || false,
  };
}

/**
 * Gets only featured articles (those with featured: true in frontmatter)
 * @returns Array of featured Article objects sorted by date descending
 */
export function getFeaturedArticles(): Article[] {
  const allArticles = getAllArticles();
  return allArticles.filter((article) => article.featured);
}
