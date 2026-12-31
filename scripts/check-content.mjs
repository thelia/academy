#!/usr/bin/env node
// Content gate, run in CI and before every commit.
//
//   npm run check                         errors block, warnings are listed
//   npm run check -- --release 3.4        also blocks on stale or missing translations
//                                         and lists pages not yet checked against 3.4
//   npm run check -- --stamp en/catalog/create-product
//                                         records that the English page matches the current French one
//   npm run check -- --stamp en/catalog/create-product --published
//                                         the same, for the frozen copy of the published version
//
// Both versions are checked (versions.config.mjs): the pages of main (src/content/docs, /next/)
// and the frozen pages of the published release. A page cannot claim a Thelia version newer
// than the one its folder describes.
import { existsSync, writeFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { next, published } from '../versions.config.mjs';
import { DOCS, PUBLISHED_DOCS, ROOT, fingerprint, isTutorial, listPages, parseArgs } from './lib.mjs';

const { options } = parseArgs(process.argv.slice(2));
const trees = [
	{ docs: DOCS, version: next.version, release: options.release },
	{ docs: PUBLISHED_DOCS, version: published.version, release: undefined },
];
const errors = [];
const warnings = [];
// "3.5.0" and "3.5" describe the same minor version.
const minor = (version) => String(version).split('.').slice(0, 2).map(Number);
const newer = (a, b) => {
	const [x, y] = [minor(a), minor(b)];
	return x[0] > y[0] || (x[0] === y[0] && x[1] > y[1]);
};

if (options.stamp) {
	const pages = listPages(options.published ? PUBLISHED_DOCS : DOCS);
	const byId = (locale) => new Map(pages.filter((page) => page.locale === locale).map((page) => [page.id, page]));
	const french = byId('fr');
	const english = byId('en');
	const id = String(options.stamp).replace(/^en\//, '').replace(/\.mdx?$/, '');
	const target = english.get(id);
	const source = french.get(id);
	if (!target || !source) {
		console.error(`No French/English pair for "${id}".`);
		process.exit(1);
	}
	// Quoted: a fingerprint made of digits and one "e" (8576632e6529) would read back as a number.
	const stamped = `translatedFrom: '${fingerprint(source)}'`;
	const text = /^translatedFrom:.*$/m.test(target.raw)
		? target.text.replace(/^translatedFrom:.*$/m, stamped)
		: target.text.replace(/^---\n/, `---\n${stamped}\n`);
	writeFileSync(target.path, text);
	console.log(`${relative(ROOT, target.path)}: ${stamped}`);
	process.exit(0);
}

// Wording the style guide rules out (docs/style-guide.md). Matched outside code blocks.
const banned = {
	fr: [
		/n['’]hésitez pas/i,
		/il est (important|essentiel) de (noter|souligner)/i,
		/il convient de/i,
		/\bplongeons\b/i,
		/découvrons ensemble/i,
		/en quelques clics/i,
		/\b(simplement|facilement)\b/i,
		/\b(puissant|robuste|incontournable|révolutionnaire)e?s?\b/i,
	],
	en: [
		/feel free/i,
		/\b(simply|easily|seamless(ly)?|robust|powerful|leverage|delve)\b/i,
		/it is (important|worth) (to note|noting)/i,
	],
};

function prose(body) {
	return body
		.replace(/```[\s\S]*?```/g, '')
		.replace(/^import .*$/gm, '')
		.replace(/`[^`]*`/g, '');
}

let total = 0;
function checkTree({ docs, version, release }) {
	const pages = listPages(docs).map((page) => ({ ...page, rel: relative(ROOT, page.path) }));
	total += pages.length;
	const byId = (locale) => new Map(pages.filter((page) => page.locale === locale).map((page) => [page.id, page]));
	const french = byId('fr');
	const english = byId('en');
	const options = { release };

	for (const page of pages) {
		if (page.locale === 'fr' && page.data.thelia && newer(page.data.thelia, version))
			errors.push(`${page.rel}: "thelia: ${page.data.thelia}" is newer than the version this folder describes (${version})`);
	}

	for (const page of pages) {
		const where = page.rel;
		const { data } = page;
		if (!data.title) errors.push(`${where}: missing title`);
		if (!data.description) errors.push(`${where}: missing description`);

		if (isTutorial(page) && page.locale === 'fr') {
			if (!data.thelia) errors.push(`${where}: missing "thelia" (version the page was checked against)`);
			if (!data.verified) errors.push(`${where}: missing "verified" (date of the last check)`);
			if (!Array.isArray(data.sources) || data.sources.length === 0)
				errors.push(`${where}: missing "sources" (code or capture behind each statement)`);
			if (options.release && data.thelia && minor(data.thelia).join('.') !== minor(options.release).join('.'))
				warnings.push(`${where}: checked against ${data.thelia}, re-check for ${options.release}`);
		}

		const text = prose(page.body);
		if (text.includes('—')) errors.push(`${where}: em dash "—" (style guide)`);
		for (const pattern of banned[page.locale]) {
			const hit = text.match(pattern);
			if (hit) errors.push(`${where}: "${hit[0]}" (style guide)`);
		}
		for (const paragraph of text.split(/\n\s*\n/)) {
			const words = paragraph.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
			if (words > 70 && !/^\s*([-*]|\d+\.|\|)/.test(paragraph))
				warnings.push(`${where}: paragraph of ${words} words, split it (style guide: 70 max)`);
		}

		// Each language links to its own pages: /en/... from an English page, never from a French one.
		for (const [, href] of page.body.matchAll(/(?<!!)\[[^\]]*\]\((\/[^)\s]*)/g)) {
			if (href.startsWith('/en/') !== (page.locale === 'en')) errors.push(`${where}: link to the other language: ${href}`);
		}

		for (const [, src] of page.body.matchAll(/!\[[^\]]*\]\(([^)\s]+)/g)) {
			if (/^https?:/.test(src)) continue;
			if (!existsSync(resolve(dirname(page.path), src))) errors.push(`${where}: image not found: ${src}`);
		}
	}

	for (const [id, page] of english) {
		const source = french.get(id);
		if (!source) {
			errors.push(`${page.rel}: English page without a French original`);
			continue;
		}
		if (!page.data.translatedFrom) {
			(options.release ? errors : warnings).push(`${page.rel}: never stamped, run "npm run check -- --stamp en/${id}" once translated`);
		} else if (page.data.translatedFrom !== fingerprint(source)) {
			(options.release ? errors : warnings).push(`${page.rel}: French page changed since translation, update it then stamp`);
		}
	}
	for (const [id, page] of french) {
		// The 404 page is shared by both languages (Starlight renders a single one).
		if (id === '404') continue;
		if (!english.has(id)) (options.release ? errors : warnings).push(`${page.rel}: no English translation yet`);
	}
}

for (const tree of trees) checkTree(tree);

for (const line of warnings) console.log(`warning  ${line}`);
for (const line of errors) console.log(`error    ${line}`);
console.log(`\n${total} pages, ${errors.length} error(s), ${warnings.length} warning(s).`);
process.exit(errors.length > 0 ? 1 : 0);
