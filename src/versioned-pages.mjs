// Markdown plugin for the two copies of the pages (versions.config.mjs).
//
// - Pages of src/content/docs describe the coming version and are served under /next/. Their links
//   are written as for the published site ("/catalog/x/"); they are pointed at the same version:
//   "/next/catalog/x/", "/en/next/catalog/x/".
// - starlight-links-validator knows a page by its path under src/content/docs, unless the page
//   gives a slug. Each page is handed its real URL as slug, so that links are checked against the
//   pages each version really has.
// It runs before the validator: list the integration before Starlight.
import { relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { next, pageId } from '../versions.config.mjs';

const src = fileURLToPath(new URL('./', import.meta.url));
// Only site pages: a path with an extension (/llms.txt) or already versioned stays as it is.
const isPageLink = (url) =>
	typeof url === 'string' &&
	url.startsWith('/') &&
	!url.startsWith('//') &&
	!new RegExp(`^/(en/)?${next.path}(/|$|#)`).test(url) &&
	!/\.[a-z0-9]+([#?].*)?$/i.test(url.split('/').pop() ?? '');
const versioned = (url) => (url === '/en' || url.startsWith('/en/') ? `/en/${next.path}${url.slice(3)}` : `/${next.path}${url}`);

const versionsPlugin = ({ fileURL }) => {
	if (!fileURL) return undefined;
	const id = pageId(relative(src, fileURLToPath(fileURL)).split('\\').join('/'));
	if (id === undefined) return undefined;
	const inNext = new RegExp(`^(en/)?${next.path}(/|$)`).test(id);
	return {
		name: 'academy-versions',
		before(_root, ctx) {
			const frontmatter = ctx.data.astro?.frontmatter;
			if (frontmatter && !frontmatter.slug && id !== 'index') frontmatter.slug = id;
		},
		element: {
			filter: ['a'],
			visit(node, ctx) {
				const href = node.properties?.href;
				if (inNext && isPageLink(href)) ctx.setProperty(node, 'href', versioned(href));
			},
		},
	};
};

/** Astro integration: list it before Starlight. */
export default function versionedPages() {
	return {
		name: 'academy-versions',
		hooks: {
			'astro:config:setup': ({ config }) => {
				config.markdown.processor.options.hastPlugins.unshift(versionsPlugin);
			},
		},
	};
}
