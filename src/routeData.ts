import { execFileSync } from 'node:child_process';
import { getCollection } from 'astro:content';
import { defineRouteMiddleware, type StarlightRouteData } from '@astrojs/starlight/route-data';
import { next, published } from '../versions.config.mjs';

type SidebarEntry = StarlightRouteData['sidebar'][number];
type SidebarLink = Extract<SidebarEntry, { type: 'link' }>;

/**
 * The home page rarely changes, so the date git gives its own file says nothing about the
 * academy. On the home pages, "Last updated" is the date of the latest change to any page
 * of the version they introduce.
 */
function latestChange(directory: string) {
	try {
		const date = execFileSync('git', ['log', '-1', '--format=%cI', '--', directory], { encoding: 'utf8' }).trim();
		return date ? new Date(date) : undefined;
	} catch {
		return undefined;
	}
}
const latestPublishedChange = latestChange(`${published.dir}/content/docs`);
const latestNextChange = latestChange('src/content/docs');

// Pages of the coming version live under /next/ (versions.config.mjs, src/content.config.ts).
const isNextId = (id: string) => new RegExp(`^(en/)?${next.path}(/|$)`).test(id);
const isNextHref = (href: string) => new RegExp(`^/(en/)?${next.path}(/|$)`).test(href);
const toPublishedId = (id: string) => id.replace(new RegExp(`^(en/)?${next.path}(/|$)`), '$1').replace(/\/$/, '');
const prefixNext = (href: string) =>
	href.startsWith('/en/') ? `/en/${next.path}${href.slice(3)}` : `/${next.path}${href}`;

let publishedIds: Set<string> | undefined;
async function existsInPublished(id: string) {
	publishedIds ??= new Set((await getCollection('docs')).map((entry) => entry.id).filter((entryId) => !isNextId(entryId)));
	return publishedIds.has(id);
}

function firstLink(entries: SidebarEntry[]): SidebarLink | undefined {
	for (const entry of entries) {
		const link = entry.type === 'link' ? entry : firstLink(entry.entries);
		if (link) return link;
	}
	return undefined;
}

function links(entries: SidebarEntry[]): SidebarLink[] {
	return entries.flatMap((entry) => (entry.type === 'link' ? [entry] : links(entry.entries)));
}

const switchLink = (label: string, href: string): SidebarLink => ({
	type: 'link',
	label,
	href,
	isCurrent: false,
	badge: undefined,
	attrs: { class: 'version-switch' },
});

export const onRequest = defineRouteMiddleware(async (context) => {
	const route = context.locals.starlightRoute;
	const english = route.locale === 'en';
	const inNext = isNextId(route.id);
	const home = english ? '/en/' : '/';
	const nextHome = english ? `/en/${next.path}/` : `/${next.path}/`;

	if (route.id === (english ? 'en' : '') && latestPublishedChange && route.lastUpdated) route.lastUpdated = latestPublishedChange;
	if (route.id === (english ? `en/${next.path}` : next.path) && latestNextChange && route.lastUpdated) route.lastUpdated = latestNextChange;

	// The sidebar config lists both versions: keep the groups of the version being read,
	// then a link to the other one. Previous and next links follow the filtered sidebar.
	const kept = route.sidebar.filter((entry) => {
		const link = entry.type === 'link' ? entry : firstLink(entry.entries);
		return link !== undefined && isNextHref(link.href) === inNext;
	});
	kept.push(
		inNext
			? switchLink(english ? `Thelia ${published.version}, current version` : `Thelia ${published.version}, version actuelle`, home)
			: switchLink(english ? `Thelia ${next.version}, coming soon` : `Thelia ${next.version}, à paraître`, nextHome),
	);
	route.sidebar = kept;

	const pages = links(kept).filter((link) => link.attrs.class !== 'version-switch');
	const current = pages.findIndex((link) => link.isCurrent);
	route.pagination = {
		prev: current > 0 ? pages[current - 1] : undefined,
		next: current >= 0 && current < pages.length - 1 ? pages[current + 1] : undefined,
	};

	if (!inNext) return;

	const publishedId = toPublishedId(route.id);
	const publishedHref = (await existsInPublished(publishedId)) ? `/${publishedId}/`.replace('//', '/') : home;
	route.entry.data.banner = {
		content: english
			? `This page describes Thelia ${next.version}, not released yet. <a href="${publishedHref}">See the current version (Thelia ${published.version})</a>.`
			: `Cette page décrit Thelia ${next.version}, pas encore publiée. <a href="${publishedHref}">Voir la version actuelle (Thelia ${published.version})</a>.`,
	};
	// Search covers the published version only: one result per question.
	route.entry.data.pagefind = false;
	for (const action of route.entry.data.hero?.actions ?? []) {
		if (action.link.startsWith('/') && !isNextHref(action.link)) action.link = prefixNext(action.link);
	}
});
