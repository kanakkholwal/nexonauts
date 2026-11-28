export type DevTool = {
	slug: string;
	title: string;
	description: string;
	category: string;
	tags: string[];
	icon?: string;
	/** A one-line before and after, shown on the card. */
	sample: { from: string; to: string };
};

export const devTools: DevTool[] = [
	{
		slug: "pdf-stripper",
		sample: { from: "report.pdf, 48 pages", to: "stripped-report.pdf, 12 pages" },
		title: "PDF Page Stripper",
		description:
			"Remove specific pages from a PDF, entirely in your browser. Powered by pdf-lib, no uploads.",
		category: "Document Tools",
		tags: ["pdf", "privacy"]
	},
	{
		slug: "image-to-webp-convertor",
		sample: { from: "photo.png, 2.4 MB", to: "photo.webp, 610 KB" },
		title: "Image → WebP Convertor",
		description:
			"Convert PNG/JPEG to WebP locally. Adjust quality and download, no server round-trips.",
		category: "Image Tools",
		tags: ["image", "webp", "compress"]
	},
	{
		slug: "schema-markup-generator",
		sample: { from: "Article, author, date", to: '{ "@type": "Article" }' },
		title: "Schema Markup Generator",
		description: "Build JSON-LD structured data for SEO-friendly pages.",
		category: "SEO",
		tags: ["seo", "schema", "json-ld"]
	},
	{
		slug: "meta-tag-generator",
		sample: { from: "Title and description", to: '<meta property="og:title" />' },
		title: "Meta Tag Generator",
		description: "Compose Open Graph + Twitter card meta tags from a few inputs.",
		category: "SEO",
		tags: ["seo", "meta", "og"]
	},
	{
		slug: "html-minifier-and-prettifier",
		sample: { from: "<div> <p>Hi</p> </div>", to: "<div><p>Hi</p></div>" },
		title: "HTML Minifier / Prettifier",
		description: "Toggle between compact and human-readable HTML.",
		category: "Web Tools",
		tags: ["html", "format"]
	},
	{
		slug: "html-parser-tool",
		sample: { from: "<b>Hi</b>", to: "&lt;b&gt;Hi&lt;/b&gt;" },
		title: "HTML Parser",
		description: "Parse and inspect HTML element trees.",
		category: "Web Tools",
		tags: ["html", "parse"]
	},
	{
		slug: "json-minifier-tool",
		sample: { from: '{ "a": 1, "b": 2 }', to: '{"a":1,"b":2}' },
		title: "JSON Minifier",
		description: "Compact JSON by stripping whitespace; reduce payload size for APIs.",
		category: "Web Tools",
		tags: ["json", "format"]
	},
	{
		slug: "css-minifier-and-prettifier",
		sample: { from: "a { color: red; }", to: "a{color:red}" },
		title: "CSS Minifier / Prettifier",
		description: "Collapse or expand stylesheets between minified and readable forms.",
		category: "Web Tools",
		tags: ["css", "format"]
	},
	{
		slug: "html-to-jsx-convertor",
		sample: { from: '<div class="x">', to: '<div className="x">' },
		title: "HTML → JSX Convertor",
		description: "Rewrite HTML attributes (class, for, etc.) as React-compatible JSX.",
		category: "Web Tools",
		tags: ["html", "jsx", "react"]
	}
];

export const devToolCategories = ["All", ...new Set(devTools.map((t) => t.category))];

export const findDevTool = (slug: string) => devTools.find((t) => t.slug === slug);
