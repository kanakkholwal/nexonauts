import { fileURLToPath } from "node:url";
import { docvia } from "@docvia/plugin-vite";
import adapter from "@sveltejs/adapter-cloudflare";
import { sveltekit } from "@sveltejs/kit/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import docviaConfig from "./docvia.config.ts";

const docviaPlugin = docvia(docviaConfig);

// @docvia/renderer-svelte still ships a broken `svelte` export condition
// pointing at ./src/index.ts, which is not published — only dist/ is.
// Still reproducing on 0.2.4. Alias the bare specifier to the dist build.
const docviaRendererSvelteDist = fileURLToPath(
	new URL("./node_modules/@docvia/renderer-svelte/dist/index.js", import.meta.url)
);

export default defineConfig({
	plugins: [
		tailwindcss(),
		docviaPlugin,
		sveltekit({
			adapter: adapter(),
			version: {
				name: `nexonauts-${process.env.GITHUB_SHA?.substring(0, 8) || "dev"}`
			},
			alias: {
				"@/*": "./src/*",
				"~/*": "./src/*",
				"@root/*": "./*",
				"src/*": "./src/*",
				"data/*": "./data/*",
				$lib: "src/lib"
			}
		})
	],
	resolve: {
		alias: [
			{ find: /^@\//, replacement: `${fileURLToPath(new URL("./src/", import.meta.url))}` },
			{ find: /^~\//, replacement: `${fileURLToPath(new URL("./src/", import.meta.url))}` },
			{ find: /^@root\//, replacement: `${fileURLToPath(new URL("./", import.meta.url))}` },
			{ find: /^src\//, replacement: `${fileURLToPath(new URL("./src/", import.meta.url))}` },
			{ find: /^data\//, replacement: `${fileURLToPath(new URL("./data/", import.meta.url))}` },
			{
				find: /^@docvia\/renderer-svelte$/,
				replacement: docviaRendererSvelteDist
			}
		]
	},
	server: {
		// Must match BASE_URL / PUBLIC_BASE_URL in .env (default 3000) — better-auth's
		// CSRF check rejects requests whose origin doesn't match baseURL.
		port: 3000
	},
	preview: {
		port: 3000
	}
});
