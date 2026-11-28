import { docs } from "virtual:docvia/source";
import { error } from "@sveltejs/kit";
import { DOC_SECTIONS } from "$lib/docs/sections";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ params }) => {
	const slugs = params.slug.split("/").filter(Boolean);
	if (!(DOC_SECTIONS as readonly string[]).includes(slugs[0])) error(404, "Page not found");

	const page = await docs.getPage(slugs);
	if (!page) error(404, "Page not found");

	const data = page.data as { title?: string; description?: string };
	return {
		slugs: page.slugs,
		section: slugs[0],
		title: data.title ?? slugs.at(-1) ?? "",
		description: data.description ?? null,
		toc: (page.headings ?? [])
			.filter((h) => h.depth === 2 || h.depth === 3)
			.map((h) => ({ id: h.id, label: h.text, depth: h.depth as 2 | 3 })),
		content: page.content
	};
};
