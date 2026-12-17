import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';
import { pageId, pagePatterns } from '../versions.config.mjs';

// Two copies of the pages share one collection: the published release at the root, main under
// /next/ (versions.config.mjs, pageId).
export const collections = {
	docs: defineCollection({
		loader: glob({
			base: './src',
			pattern: pagePatterns,
			generateId: ({ entry }) => pageId(entry) ?? entry,
		}),
		// Extra front matter used by scripts/check-content.mjs and scripts/impacted.mjs.
		// Never rendered: it records where each statement was checked.
		schema: docsSchema({
			extend: z.object({
				// Thelia version the page was checked against, e.g. "3.3".
				thelia: z.string().optional(),
				// Date of the last check against code and screens.
				verified: z.coerce.date().optional(),
				// "<owner>/<repo>:<path>[:<line>]" for code, "capture:<manifest>" for screens.
				sources: z.array(z.string()).default([]),
				// English pages only: fingerprint of the French page they translate.
				translatedFrom: z.string().optional(),
			}),
		}),
	}),
	// UI strings overriding Starlight's own translations (src/content/i18n/<lang>.json).
	i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
};
