import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
	loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
	// strictObject : une faute de frappe dans un nom de champ fait échouer le build.
	schema: z.strictObject({
		title: z.string(),
		order: z.number().int().positive(),
		category: z.string(),
		summary: z.string(),
		stack: z.array(z.string()),
		skills: z.array(z.string()),
		/** Chemin relatif à `public/`, par exemple `videos/push-swap.mp4`. */
		video: z.string().optional(),
		/** Chemin relatif à `public/`, par exemple `videos/push-swap.jpg`. */
		poster: z.string().optional(),
		repo: z.url().optional(),
		demo: z.url().optional(),
		/** Carte plus large que les autres sur l'accueil. */
		featured: z.boolean().default(false),
	}),
});

export const collections = { projects };
