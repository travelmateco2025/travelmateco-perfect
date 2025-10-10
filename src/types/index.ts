export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  ogImage: string;
  author: string;
  keywords: string[];
  mainNav: MainNavItem[];
  links: {
    instagram: string;
    amazon: string;
    email: string;
  };
}

export interface MainNavItem {
  title: string;
  href: string;
  disabled?: boolean;
}

export interface Product {
  id: string;
  name: string;
  shortName?: string;
  description: string;
  image: string;
  amazonLink: string;
  badge?: string;
  features: string[];
  price?: string;
}

export interface Review {
  id: number;
  rating: number;
  text: string;
  author: string;
  location?: string;
}

export interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}
