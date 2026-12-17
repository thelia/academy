// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';
import starlightLinksValidator from 'starlight-links-validator';
import { sidebar } from './sidebar.config.mjs';
import versionedPages from './src/versioned-pages.mjs';
import { next, published } from './versions.config.mjs';

export default defineConfig({
	site: 'https://academy.thelia.net',
	trailingSlash: 'always',
	integrations: [
		// Before Starlight: pages of main served under /next/, links checked per version (versions.config.mjs).
		versionedPages(),
		starlight({
			title: { fr: 'Académie Thelia', en: 'Thelia Academy' },
			description: 'Apprendre à gérer une boutique Thelia, pas à pas.',
			defaultLocale: 'root',
			locales: {
				root: { label: 'Français', lang: 'fr' },
				en: { label: 'English', lang: 'en' },
			},
			logo: {
				light: './src/assets/logo.svg',
				dark: './src/assets/logo-white.svg',
				replacesTitle: true,
			},
			favicon: '/favicon-32x32.png',
			head: [{ tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } }],
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/thelia/academy' }],
			lastUpdated: true,
			routeMiddleware: './src/routeData.ts',
			customCss: [
				'@fontsource-variable/bricolage-grotesque',
				'@fontsource-variable/hanken-grotesk',
				'./src/styles/theme.css',
			],
			components: {
				Footer: './src/components/Footer.astro',
				Head: './src/components/Head.astro',
				EditLink: './src/components/EditLink.astro',
			},
			// The frozen pages of the published version get the same Markdown treatment as src/content/docs.
			markdown: { processedDirs: [`./${published.dir}/content/docs/`] },
			sidebar,
			plugins: [starlightLinksValidator()],
		}),
		// Declared here, Starlight leaves its own sitemap out: same locales, without the pages of the
		// coming version, which are noindex and must not be submitted to search engines.
		sitemap({
			i18n: { defaultLocale: 'root', locales: { root: 'fr', en: 'en' } },
			filter: (page) => !new RegExp(`^/(en/)?${next.path}/`).test(new URL(page).pathname),
		}),
	],
});
