import { categories } from './data/categories';
import { getAllArticles } from './articles';
import type { Article, Category } from './types';

/**
 * Gets all categories with article counts
 * Attempts to use actual article counts from the content directory,
 * falls back to static data counts if no articles exist
 * @returns Array of Category objects
 */
export function getAllCategories(): Category[] {
  const articles = getAllArticles();

  return categories.map((cat) => {
    // If we have actual articles, count them; otherwise use static data
    const actualCount =
      articles.length > 0
        ? articles.filter((article) => article.category.slug === cat.slug).length
        : cat.articleCount;

    return {
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      icon: cat.icon,
      color: cat.color,
      description: `Articles about ${cat.name}`,
      articleCount: actualCount || cat.articleCount,
    };
  });
}

/**
 * Gets a single category by its slug
 * @param slug - The URL slug of the category
 * @returns Category object or null if not found
 */
export function getCategoryBySlug(slug: string): Category | null {
  const allCategories = getAllCategories();
  return allCategories.find((cat) => cat.slug === slug) || null;
}

/**
 * Gets all articles that belong to a specific category
 * @param categorySlug - The slug of the category to filter by
 * @returns Array of Article objects in the specified category
 */
export function getArticlesByCategory(categorySlug: string): Article[] {
  const allArticles = getAllArticles();
  return allArticles.filter((article) => article.category.slug === categorySlug);
}
