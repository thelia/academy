// Which Thelia version each part of the academy describes.
//
// - The published version (the latest Thelia release) is served at the root: /catalog/…, /en/catalog/….
//   Its pages are a frozen copy kept in `published.dir`, images included.
// - `src/content/docs` follows `main`: features merged but not released yet. It is served under
//   /next/ and /en/next/, with a banner saying it describes the coming version.
//
// docs/maintenance.md, "Une version sort", explains how to move from one release to the next.
export const published = {
	version: '3.4',
	dir: 'src/versions/3.4',
};

export const next = {
	version: '3.5',
	path: 'next',
};

const publishedPrefix = `${published.dir.replace(/^src\//, '')}/content/docs/`;
const nextPrefix = 'content/docs/';

/**
 * Page id (its URL without slashes) of a Markdown file, from its path under src/:
 *   <published.dir>/content/docs/catalog/x.md  ->  catalog/x       (/catalog/x/)
 *   src/content/docs/catalog/x.md              ->  next/catalog/x  (/next/catalog/x/)
 * English pages keep the locale first: en/catalog/x, en/next/catalog/x.
 * Returns undefined for a file outside both copies.
 */
export function pageId(pathFromSrc) {
	const inNext = pathFromSrc.startsWith(nextPrefix);
	if (!inNext && !pathFromSrc.startsWith(publishedPrefix)) return undefined;
	const path = pathFromSrc.slice(inNext ? nextPrefix.length : publishedPrefix.length).replace(/\.mdx?$/, '');
	const segments = path.split('/').map((segment) => segment.toLowerCase());
	if (segments.at(-1) === 'index') segments.pop();
	if (inNext) segments.splice(segments[0] === 'en' ? 1 : 0, 0, next.path);
	return segments.join('/') || 'index';
}

/** Glob patterns, relative to src/, of the pages of both copies. */
export const pagePatterns = [
	`${publishedPrefix}**/[^_]*.{md,mdx}`,
	`${nextPrefix}**/[^_]*.{md,mdx}`,
	// Starlight renders a single 404 page, the published one.
	`!${nextPrefix}404.md`,
];
