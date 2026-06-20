import { categories } from "@/lib/data/categories";
import CategoryItem from "./CategoryItem";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function BrowseTopics() {
  return (
    <ScrollReveal>
      <section className="py-20">
        <div className="section-container">
          {/* Section Header */}
          <div className="mb-12">
            <p className="text-primary text-xs sm:text-sm font-semibold uppercase tracking-widest mb-2">
              BROWSE TOPICS
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold">
              Explore by Category
            </h2>
          </div>

          {/* Categories Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <CategoryItem
                key={category.id}
                name={category.name}
                slug={category.slug}
                icon={category.icon}
                color={category.color}
                articleCount={category.articleCount}
              />
            ))}
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}
