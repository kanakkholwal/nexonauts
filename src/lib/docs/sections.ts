import { docs } from "virtual:docvia/source";

export const DOC_SECTIONS = ["packages", "templates"] as const;

type Fm = { title?: string; order?: number; draft?: boolean };

export type DocsNavSectionData = {
	id: string;
	label: string;
	items: { href: string; label: string }[];
};

const LABELS: Record<string, string> = { packages: "Packages", templates: "Templates" };

/** getPages() has empty frontmatter in dev, so each page is fetched for real metadata. */
export async function loadDocsNav(): Promise<DocsNavSectionData[]> {
	const entries = docs.getPages();
	return Promise.all(
		DOC_SECTIONS.map(async (section) => {
			const pages = (
				await Promise.all(
					entries
						.filter((e) => e.slugs[0] === section)
						.map(async (e) => {
							const page = await docs.getPage(e.slugs);
							const data = (page?.data ?? {}) as Fm;
							if (data.draft) return null;
							const isIndex = e.slugs.length === 1;
							return {
								href: `/docs/${e.slugs.join("/")}`,
								label: isIndex ? "Overview" : (data.title ?? e.slugs.at(-1) ?? ""),
								order: isIndex ? -1 : (data.order ?? Number.MAX_SAFE_INTEGER)
							};
						})
				)
			)
				.filter((p): p is NonNullable<typeof p> => p !== null)
				.sort((a, b) => a.order - b.order || a.label.localeCompare(b.label));
			return {
				id: section,
				label: LABELS[section],
				items: pages.map(({ href, label }) => ({ href, label }))
			};
		})
	);
}
