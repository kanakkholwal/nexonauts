import { docs } from "virtual:docvia/source";

type Frontmatter = {
	title?: string;
	description?: string;
	tags?: string[];
	draft?: boolean;
	order?: number;
};

export type DocMeta = {
	slugs: string[];
	title: string;
	description: string | null;
	tags: string[];
	order: number;
};

export type TocItem = { id: string; label: string; depth: 2 | 3 };

/** Dev-mode getPages() has empty frontmatter, so each page is fetched for real metadata. */
export async function listDocs(
	under: string[] = [],
	opts: { exclude?: string[]; includeIndex?: boolean } = {}
): Promise<DocMeta[]> {
	const entries = docs.getPages().filter((e) => {
		if (!under.every((s, i) => e.slugs[i] === s)) return false;
		if (!opts.includeIndex && e.slugs.length <= under.length) return false;
		return !(under.length === 0 && opts.exclude?.includes(e.slugs[0]));
	});

	const metas = await Promise.all(
		entries.map(async (e) => {
			const fm = ((await docs.getPage(e.slugs))?.data ?? {}) as Frontmatter;
			if (fm.draft) return null;
			return {
				slugs: e.slugs,
				title: fm.title ?? e.slugs.at(-1) ?? "",
				description: fm.description ?? null,
				tags: fm.tags ?? [],
				order: e.slugs.length === under.length ? -1 : (fm.order ?? Number.MAX_SAFE_INTEGER)
			};
		})
	);

	return metas
		.filter((m): m is DocMeta => m !== null)
		.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}

export async function getArticle(slugs: string[]) {
	const page = await docs.getPage(slugs);
	if (!page) return null;
	const fm = page.data as Frontmatter;
	return {
		slugs: page.slugs,
		title: fm.title ?? slugs.at(-1) ?? "",
		description: fm.description ?? null,
		toc: (page.headings ?? [])
			.filter((h) => h.depth === 2 || h.depth === 3)
			.map((h): TocItem => ({ id: h.id, label: h.text, depth: h.depth as 2 | 3 })),
		content: page.content
	};
}

export type NavLink = { href: string; label: string };

/** The link before and after `href` within an ordered list. */
export function neighbours(list: NavLink[], href: string) {
	const i = list.findIndex((l) => l.href === href);
	return {
		prev: i > 0 ? list[i - 1] : null,
		next: i >= 0 && i < list.length - 1 ? list[i + 1] : null
	};
}
