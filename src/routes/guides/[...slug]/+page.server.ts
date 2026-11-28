import { error, redirect } from "@sveltejs/kit";
import { getArticle, listDocs, neighbours } from "$lib/docs/pages";
import { NON_GUIDE_ROOTS } from "$lib/docs/sections";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ params }) => {
	const slugs = params.slug ? params.slug.split("/").filter(Boolean) : [];

	if (slugs[0] === "learn") redirect(308, `/learn/${slugs.slice(1).join("/")}`);
	if (slugs[0] === "packages" || slugs[0] === "templates") {
		redirect(308, `/docs/${slugs.join("/")}`);
	}

	const article = await getArticle(slugs);
	if (!article) error(404, "Guide not found");

	const guides = await listDocs([], { exclude: NON_GUIDE_ROOTS });
	const nav = guides.map((g) => ({ href: `/guides/${g.slugs.join("/")}`, label: g.title }));
	return { ...article, nav, ...neighbours(nav, `/guides/${article.slugs.join("/")}`) };
};
