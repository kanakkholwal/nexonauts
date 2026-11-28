import { listDocs } from "$lib/docs/pages";
import { LEARN_LANGUAGES } from "$lib/docs/sections";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async () => {
	const languages = await Promise.all(
		Object.entries(LEARN_LANGUAGES).map(async ([code, meta]) => ({
			code,
			...meta,
			topicCount: (await listDocs(["learn", code])).length
		}))
	);
	return { languages: languages.filter((l) => l.topicCount > 0) };
};
