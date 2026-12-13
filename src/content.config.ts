import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import { projectTypes } from './data/project-types';
import { contentTopics } from './data/content-topics';
import { blogCategorySlugs } from './data/blog-categories';

const fallbackImage = '/images/idecal-logo.webp';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().default('Dịch vụ decal chuyên nghiệp iDecal'),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    date: z.coerce.date().optional(),
    category: z.string().default('Hướng dẫn'),
    categorySlug: z.enum(blogCategorySlugs).optional(),
    categories: z.array(z.string()).optional(),
    author: z.string().optional(),
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
    focusKeyword: z.string().optional(),
    contentTopics: z.array(z.enum(contentTopics)).optional(),
    xmlPreserved: z.boolean().optional(),
    editorialReview: z.string().optional(),
    wordpressId: z.number().int().optional(),
    originalUrl: z.url().optional(),
    image: z.string().default('/images/van-phong/giai-phap-decal-mo.webp'),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    client: z.string().default('Khách hàng iDecal'),
    category: z.enum([...projectTypes, 'Căn hộ']).transform(value => value === 'Căn hộ' ? 'Nhà ở dân dụng' : value),
    image: z.string().default(fallbackImage),
    description: z.string().default(''),
    pubDate: z.coerce.date(),
    gallery: z.array(z.string()).default([]),
    beforeAfter: z.object({before:z.string(),after:z.string(),beforeAlt:z.string().optional(),afterAlt:z.string().optional(),placeholder:z.boolean().default(false)}).optional(),
    cardDescription: z.string().optional(),
    completedDate: z.coerce.date().optional(),
    investor: z.string().optional(),
    service: z.string().optional(),
    location: z.string().optional(),
  }),
});

export const collections = { blog, projects };
