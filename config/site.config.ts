/**
 * 网站配置（由 new-site.mjs 生成，可随时手动调整）
 */

import { SiteConfig } from '@/types/article';

export const siteConfig: SiteConfig = {
  name: 'Existenz24',

  description: 'Step-by-step startup guides, business software reviews and small business ideas from Existenz24.',

  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://existenz24.biz',

  contactEmail: 'contact@example.com',

  categories: [
    {
      id: 'category-1',
      name: 'Software Reviews',
      slug: 'software-reviews',
      description: 'Business software reviews with honest verdicts',
    },
    {
      id: 'category-2',
      name: 'Software Comparisons',
      slug: 'software-comparisons',
      description: 'Business tools compared head to head',
    },
    {
      id: 'category-3',
      name: 'Startup Guides',
      slug: 'startup-guides',
      description: 'First-year decisions without the guesswork',
    },
    {
      id: 'category-4',
      name: 'Freelance Guides',
      slug: 'freelance-guides',
      description: 'Freelance admin, rates and tools',
    },
    {
      id: 'category-5',
      name: 'Best Value Picks',
      slug: 'best-software-picks',
      description: 'The tools we would actually pay for',
    },
  ],
};

/** 分类 slug → 展示名（文章卡片/标签等处避免直接显示 slug） */
export function categoryName(slug: string): string {
  const matched = siteConfig.categories.find(
    (c) => c.slug.toLowerCase() === String(slug).toLowerCase()
  );
  return matched ? matched.name : String(slug);
}
