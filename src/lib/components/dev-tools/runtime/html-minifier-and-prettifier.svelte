<script lang="ts">
import FileCode from "@tabler/icons-svelte/icons/file-code";
import Maximize2 from "@tabler/icons-svelte/icons/maximize";
import Minimize2 from "@tabler/icons-svelte/icons/minimize";
import pretty from "pretty";
import FormatterTool from "./formatter-tool.svelte";
</script>

<FormatterTool
	title="HTML Minifier & Beautifier"
	description="Collapse markup for shipment or prettify it for edits and reviews."
	icon={FileCode}
	inputIcon={FileCode}
	noun="HTML"
	tags={["html", "format", "minify", "beautify"]}
	placeholder="<main>Hello</main>"
	steps={[
		{
			label: "Minify",
			icon: Minimize2,
			run: (src) => src.replace(/>\s+</g, "><").replace(/\n/g, "").trim(),
			resultTitle: "Minified HTML",
			toast: "HTML minified",
			showSavings: true
		},
		{
			label: "Prettify",
			icon: Maximize2,
			run: (src) => pretty(src, { ocd: true }),
			resultTitle: "Prettified HTML",
			toast: "HTML formatted"
		}
	]}
/>
