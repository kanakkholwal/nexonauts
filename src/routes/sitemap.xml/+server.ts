import { docs } from "virtual:docvia/source";
import { env } from "$env/dynamic/private";
import { devTools } from "../dev-tools/tools";
import type { RequestHandler } from "./$types";

const SITE_URL = env.WEBSITE_URL ?? env.BASE_URL ?? "https://nexonauts.com";

function escapeXml(unsafe: string) {
	return unsafe.replace(/[<>&'"]/g, (c) => {
		switch (c) {
			case "<":
				return "&lt;";
			case ">":
				return "&gt;";
			case "&":
				return "&amp;";
			case "'":
				return "&apos;";
			case '"':
				return "&quot;";
			default:
				return "";
		}
	});
}

function generateSiteMap(pages: { path: string; date: string }[]) {
	return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="https://www.sitemaps.org/schemas/sitemap/0.9">
${pages
	.map(
		(p) => `  <url>
    <loc>${SITE_URL + escapeXml(p.path)}</loc>
    <lastmod>${escapeXml(p.date)}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`
	)
	.join("\n")}
</urlset>`;
}

export const GET: RequestHandler = async () => {
	const now = new Date().toISOString();

	const manualRoutes = [
		{ path: "/", date: now },
		{ path: "/contact", date: now },
		{ path: "/copyright", date: now },
		{ path: "/pricing", date: now },
		{ path: "/privacy", date: now },
		{ path: "/tos", date: now },
		{ path: "/auth/sign-in", date: now },
		{ path: "/dev-tools", date: now },
		{ path: "/docs", date: now },
		{ path: "/guides", date: now },
		{ path: "/learn", date: now },
		{ path: "/learn/go", date: now },
		...devTools.map((t) => ({ path: `/dev-tools/${t.slug}`, date: now }))
	];

	// Pull every Docvia-served page (guides + by-example topics) into the sitemap.
	const docviaPages = docs
		.getPages()
		.map((p) => {
			const slugPath = p.slugs.join("/");
			if (!slugPath) return null;
			const path =
				p.slugs[0] === "learn"
					? `/learn/${p.slugs.slice(1).join("/")}`
					: p.slugs[0] === "packages" || p.slugs[0] === "templates"
						? `/docs/${slugPath}`
						: `/guides/${slugPath}`;
			return { path, date: now };
		})
		.filter((p): p is { path: string; date: string } => p !== null);

	const sitemap = generateSiteMap([...manualRoutes, ...docviaPages]);

	return new Response(sitemap, {
		status: 200,
		headers: { "Content-Type": "application/xml; charset=utf-8" }
	});
};
