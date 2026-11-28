import { error } from "@sveltejs/kit";
import { getArticle } from "$lib/docs/pages";
import { DOC_SECTIONS } from "$lib/docs/sections";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ params }) => {
	const slugs = params.slug.split("/").filter(Boolean);
	if (!(DOC_SECTIONS as readonly string[]).includes(slugs[0])) error(404, "Page not found");

	const article = await getArticle(slugs);
	if (!article) error(404, "Page not found");
	return { ...article, section: slugs[0] };
};
