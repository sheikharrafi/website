"use client";

import Link from "next/link";
import { Atom, Bot, Rocket, Dna, Code, Leaf, type LucideProps } from "lucide-react";

interface CategoryItemProps {
  name: string;
  slug: string;
  icon: string;
  color: string;
  articleCount: number;
}

const iconMap: Record<string, React.ComponentType<LucideProps>> = {
  Atom,
  Bot,
  Rocket,
  Dna,
  Code,
  Leaf,
};

export default function CategoryItem({ name, slug, icon, color, articleCount }: CategoryItemProps) {
  const IconComponent = iconMap[icon] || Atom;

  return (
    <Link
      href={`/categories/${slug}`}
      className="group flex flex-col items-center justify-center gap-3 p-6 rounded-xl bg-surface border border-transparent hover:border-primary transition-all duration-200 hover:scale-105"
    >
      <div
        className="flex items-center justify-center w-12 h-12 rounded-lg transition-colors duration-200"
        style={{ backgroundColor: `${color}20` }}
      >
        <IconComponent
          size={24}
          color={color}
          className="transition-colors duration-200 group-hover:!text-primary"
        />
      </div>
      <h3 className="text-sm font-semibold text-text-primary text-center">{name}</h3>
      <p className="text-xs text-text-muted">{articleCount} Articles</p>
    </Link>
  );
}
