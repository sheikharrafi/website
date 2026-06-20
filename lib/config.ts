// Site configuration for "Curious Mind - Science & Technology" blog

export interface NavLink {
  label: string;
  href: string;
}

export interface AuthorConfig {
  name: string;
  avatar: string;
  bio: string;
  email: string;
}

export interface SocialLinks {
  twitter: string;
  github: string;
  linkedin: string;
  email: string;
}

export interface SiteConfigType {
  title: string;
  subtitle: string;
  description: string;
  url: string;
  author: AuthorConfig;
  socialLinks: SocialLinks;
  navigation: NavLink[];
}

export const siteConfig: SiteConfigType = {
  title: "Curious Mind",
  subtitle: "SCIENCE & TECHNOLOGY",
  description:
    "Thoughts, discoveries, and deep dives into the science and technology shaping tomorrow.",
  url: "https://curiousmind.blog",
  author: {
    name: "Curious Mind",
    avatar: "/images/avatar.jpg",
    bio: "A science and technology enthusiast exploring the frontiers of human knowledge.",
    email: "hello@curiousmind.blog",
  },
  socialLinks: {
    twitter: "https://twitter.com/curiousmind",
    github: "https://github.com/curiousmind",
    linkedin: "https://linkedin.com/in/curiousmind",
    email: "mailto:hello@curiousmind.blog",
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "Articles", href: "/articles" },
    { label: "Categories", href: "/categories" },
    { label: "About Me", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "/contact" },
  ],
};
