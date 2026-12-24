import {defineCollection,z} from 'astro:content';
import {glob} from 'astro/loaders';
const schema=z.object({
  title:z.string().min(1),description:z.string().min(1),date:z.coerce.date().optional(),
  tags:z.array(z.string()).default([]),lang:z.enum(['en','fa']).default('en'),
  source:z.string().url().optional(),pdf:z.string().optional(),repository:z.string().url().optional(),
  featured:z.boolean().default(false),draft:z.boolean().default(false),
  status:z.string().optional(),kind:z.string().optional(),order:z.number().default(100)
});
export const collections={
  blog:defineCollection({loader:glob({pattern:'**/*.{md,mdx}',base:'./src/content/blog'}),schema}),
  projects:defineCollection({loader:glob({pattern:'**/*.{md,mdx}',base:'./src/content/projects'}),schema}),
  research:defineCollection({loader:glob({pattern:'**/*.{md,mdx}',base:'./src/content/research'}),schema}),
};
