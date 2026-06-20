import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Combines class names using clsx and tailwind-merge
 * Handles conditional classes and resolves Tailwind CSS conflicts
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Calculates reading time based on word count
 * Uses average reading speed of 200 words per minute
 * @param content - The text content to analyze
 * @returns Reading time in minutes (minimum 1)
 */
export function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.ceil(words / wordsPerMinute);
  return Math.max(1, minutes);
}

/**
 * Generates a URL-safe slug from a title string
 * Converts to lowercase, replaces spaces/special chars with hyphens
 * @param title - The title to slugify
 * @returns URL-safe slug string
 */
export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Remove non-word chars (except spaces and hyphens)
    .replace(/\s+/g, '-')     // Replace spaces with hyphens
    .replace(/-+/g, '-')      // Replace multiple hyphens with single
    .replace(/^-+|-+$/g, ''); // Trim hyphens from start and end
}

/**
 * Validates if a string is a valid URL slug format
 * Valid slugs contain only lowercase letters, numbers, and hyphens
 * @param slug - The slug string to validate
 * @returns true if valid slug format
 */
export function validateSlug(slug: string): boolean {
  if (!slug || slug.length === 0) return false;
  const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  return slugRegex.test(slug);
}

/**
 * Formats a date string for display
 * @param dateString - ISO date string or parseable date string
 * @returns Formatted date string (e.g., "May 12, 2024")
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
