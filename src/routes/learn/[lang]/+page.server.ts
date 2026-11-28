import { error } from "@sveltejs/kit";
import { listDocs } from "$lib/docs/pages";
import { LEARN_LANGUAGES } from "$lib/docs/sections";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ params }) => {
	const language = LEARN_LANGUAGES[params.lang];
	if (!language) error(404, "Unknown language");

	const topics = await listDocs(["learn", params.lang]);
	return {
		lang: params.lang,
		langName: language.name,
		topics: topics.map((t) => ({ ...t, topicSlug: t.slugs.slice(2).join("/") }))
	};
};
