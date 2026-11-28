<script lang="ts">
import Braces from "@tabler/icons-svelte/icons/braces";
import FileJson from "@tabler/icons-svelte/icons/json";
import Maximize2 from "@tabler/icons-svelte/icons/maximize";
import Minimize2 from "@tabler/icons-svelte/icons/minimize";
import FormatterTool from "./formatter-tool.svelte";
</script>

<FormatterTool
	title="JSON Minifier & Beautifier"
	description="Validate, compact, and format JSON payloads without leaving the browser."
	icon={Braces}
	inputIcon={FileJson}
	noun="JSON"
	tags={["json", "format", "minify", "validate"]}
	placeholder={`{ "paste": "json here" }`}
	steps={[
		{
			label: "Minify",
			icon: Minimize2,
			run: (src) => JSON.stringify(JSON.parse(src)),
			resultTitle: "Minified JSON",
			toast: "JSON minified",
			showSavings: true
		},
		{
			label: "Beautify",
			icon: Maximize2,
			run: (src) => JSON.stringify(JSON.parse(src), null, 2),
			resultTitle: "Beautified JSON",
			toast: "JSON formatted"
		}
	]}
/>
