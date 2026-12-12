import { execFileSync } from 'node:child_process';
import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

/**
 * The home page rarely changes, so the date git gives its own file says nothing about the
 * academy. On the home pages, "Last updated" is the date of the latest change to any page.
 */
const latestContentChange = (() => {
	try {
		const date = execFileSync('git', ['log', '-1', '--format=%cI', '--', 'src/content/docs'], { encoding: 'utf8' }).trim();
		return date ? new Date(date) : undefined;
	} catch {
		return undefined;
	}
})();

const HOME_PAGES = new Set(['', 'en']);

export const onRequest = defineRouteMiddleware((context) => {
	const route = context.locals.starlightRoute;

	if (HOME_PAGES.has(route.id) && latestContentChange && route.lastUpdated) {
		route.lastUpdated = latestContentChange;
	}
});
