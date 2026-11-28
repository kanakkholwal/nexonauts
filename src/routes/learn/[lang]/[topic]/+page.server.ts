import { error } from "@sveltejs/kit";
import { getArticle, listDocs, neighbours } from "$lib/docs/pages";
import { LEARN_LANGUAGES } from "$lib/docs/sections";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ params }) => {
	const { lang, topic } = params;
	const language = LEARN_LANGUAGES[lang];
	if (!language) error(404, "Unknown language");

	const article = await getArticle(["learn", lang, topic]);
	if (!article) error(404, "Example not found");

	const topics = await listDocs(["learn", lang]);
	const nav = topics.map((t) => ({
		href: `/learn/${lang}/${t.slugs.slice(2).join("/")}`,
		label: t.title
	}));
	return {
		...article,
		lang,
		langName: language.name,
		nav,
		...neighbours(nav, `/learn/${lang}/${topic}`)
	};
};
