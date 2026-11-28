import { listDocs } from "./pages";

export const DOC_SECTIONS = ["packages", "templates"] as const;

const LABELS: Record<(typeof DOC_SECTIONS)[number], string> = {
	packages: "Packages",
	templates: "Templates"
};

export type DocsNavSectionData = {
	id: string;
	label: string;
	items: { href: string; label: string }[];
};

export async function loadDocsNav(): Promise<DocsNavSectionData[]> {
	return Promise.all(
		DOC_SECTIONS.map(async (id) => {
			const pages = await listDocs([id], { includeIndex: true });
			return {
				id,
				label: LABELS[id],
				items: pages.map((p) => ({
					href: `/docs/${p.slugs.join("/")}`,
					label: p.slugs.length === 1 ? "Overview" : p.title
				}))
			};
		})
	);
}

/** Top-level docvia folders that have their own route; everything else is a guide. */
export const NON_GUIDE_ROOTS: string[] = ["learn", ...DOC_SECTIONS];

export const LEARN_LANGUAGES: Record<string, { name: string; tagline: string }> = {
	go: {
		name: "Go",
		tagline: "Concurrency primitives, channels, and the things that make Go feel like Go."
	}
};
