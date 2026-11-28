<script lang="ts">
import Maximize2 from "@tabler/icons-svelte/icons/maximize";
import Minimize2 from "@tabler/icons-svelte/icons/minimize";
import Palette from "@tabler/icons-svelte/icons/palette";
import cssbeautify from "cssbeautify";
import FormatterTool from "./formatter-tool.svelte";

const minifyCss = (css: string) =>
	css
		.replace(/\/\*[\s\S]*?\*\//g, "")
		.replace(/\s+/g, " ")
		.replace(/\s*([{}:;,>])\s*/g, "$1")
		.replace(/;}/g, "}")
		.trim();
</script>

<FormatterTool
	title="CSS Minifier & Beautifier"
	description="Shrink stylesheets for production or expand them back into readable source."
	icon={Palette}
	inputIcon={Palette}
	noun="CSS"
	tags={["css", "format", "minify", "beautify"]}
	placeholder="/* Paste CSS here */"
	steps={[
		{
			label: "Minify",
			icon: Minimize2,
			run: minifyCss,
			resultTitle: "Minified CSS",
			toast: "CSS minified",
			showSavings: true
		},
		{
			label: "Beautify",
			icon: Maximize2,
			run: (src) => cssbeautify(src, { indent: "  ", autosemicolon: true }),
			resultTitle: "Beautified CSS",
			toast: "CSS formatted"
		}
	]}
/>
