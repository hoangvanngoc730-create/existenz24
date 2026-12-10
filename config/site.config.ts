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
      name: 'Startup Guides',
      slug: 'startup-guides',
      description: 'Startup Guides articles and buying advice',
    },
    {
      id: 'category-2',
      name: 'Business Software Reviews',
      slug: 'software-reviews',
      description: 'Business Software Reviews articles and buying advice',
    },
    {
      id: 'category-3',
      name: 'Business Ideas',
      slug: 'business-ideas',
      description: 'Business Ideas articles and buying advice',
    },
  ],
};
