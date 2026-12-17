// /llms.txt (https://llmstxt.org): the list of tutorials, by section, for AI assistants.
// Built from the pages themselves, so a new tutorial shows up without editing this file.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { sections } from '../../sidebar.config.mjs';
import { next } from '../../versions.config.mjs';

export const GET: APIRoute = async ({ site }) => {
	// The published version only: pages under /next/ describe a Thelia version not released yet.
	const docs = await getCollection('docs', ({ id }) => !new RegExp(`^(en/)?${next.path}(/|$)`).test(id));
	const link = (id: string) => new URL(`/${id}/`, site).href;
	const order = (entry: (typeof docs)[number]) => entry.data.sidebar?.order ?? 1000;

	const list = (english: boolean) =>
		sections
			.map(({ directory, label, en }) => {
				const prefix = `${english ? 'en/' : ''}${directory}/`;
				const pages = docs
					.filter(({ id }) => id.startsWith(prefix))
					.sort((a, b) => order(a) - order(b) || a.data.title.localeCompare(b.data.title));
				if (!pages.length) return '';
				const lines = pages.map(({ id, data }) => `- [${data.title}](${link(id)}): ${data.description ?? ''}`.trimEnd());
				return `### ${english ? en : label}\n\n${lines.join('\n')}`;
			})
			.filter(Boolean)
			.join('\n\n');

	const body = `# Académie Thelia / Thelia Academy

> Tutoriels pas à pas pour gérer une boutique en ligne Thelia (logiciel e-commerce libre) depuis son back-office : catalogue, commandes, clients, promotions, paiement, livraison, réglages. Chaque page est vérifiée sur le code et les écrans de la version de Thelia qu'elle indique.
> Step-by-step tutorials for running a Thelia online store (open source e-commerce software) from its back office. Each page is checked against the code and screens of the Thelia version it names.

Developer documentation: https://doc.thelia.net

## Français

${list(false)}

## English

${list(true)}
`;
	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
