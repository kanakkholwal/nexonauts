<script lang="ts">
import Atom from "@tabler/icons-svelte/icons/atom";
import Code2 from "@tabler/icons-svelte/icons/code";
import Wand2 from "@tabler/icons-svelte/icons/wand";
import { Button } from "$lib/components/ui/button";
import { Input } from "$lib/components/ui/input";
import { Switch } from "$lib/components/ui/switch";
import { Textarea } from "$lib/components/ui/textarea";
import ToolEmpty from "./tool-empty.svelte";
import ToolPane from "./tool-pane.svelte";
import ToolShell from "./tool-shell.svelte";

const defaultHtml = `<!-- Hello world -->
<div class="awesome">
  <label for="name">Enter your name:</label>
  <input type="text" id="name" />
</div>`;

const VOID_TAGS = ["img", "input", "br", "hr", "meta", "link"];

let input = $state(defaultHtml);
let manual = $state("");
let liveMode = $state(true);
let createComponent = $state(false);
let componentName = $state("MyComponent");
let hideComments = $state(false);

function convertHtmlToJsx(html: string) {
	let jsx = html
		.replace(/class=/g, "className=")
		.replace(/for=/g, "htmlFor=")
		.replace(/tabindex=/g, "tabIndex=")
		.replace(/autoplay=/g, "autoPlay=")
		.replace(/<!--/g, "{/*")
		.replace(/-->/g, "*/}");

	for (const tag of VOID_TAGS) {
		jsx = jsx.replace(new RegExp(`<${tag}([^>]*?)(?<!/)>`, "g"), `<${tag}$1 />`);
	}
	if (hideComments) jsx = jsx.replace(/{\/\*[\s\S]*?\*\/}/g, "");
	if (createComponent) {
		const body = jsx
			.split("\n")
			.map((line) => `      ${line}`)
			.join("\n");
		jsx = `const ${componentName} = () => {\n  return (\n    <>\n${body}\n    </>\n  );\n};`;
	}
	return jsx;
}

const output = $derived(liveMode ? convertHtmlToJsx(input) : manual);
</script>

<ToolShell
	title="HTML to JSX Converter"
	description="Convert raw HTML into React-friendly JSX with browser-only transforms."
	icon={Atom}
	category="Web Tools"
	tags={["html", "jsx", "react", "converter"]}
	clearLabel="Clear"
	canClear={Boolean(input)}
	onClear={() => {
		input = "";
		manual = "";
	}}
>
	<div class="space-y-6">
		<div class="bg-card flex flex-wrap items-center gap-x-6 gap-y-3 rounded-xl border border-border p-4">
			<Switch bind:checked={liveMode} label="Live mode" />
			<Switch bind:checked={createComponent} label="Wrap in a component" />
			<Switch bind:checked={hideComments} label="Remove comments" />
			<Input
				bind:value={componentName}
				disabled={!createComponent}
				aria-label="Component name"
				class="h-8 w-44 font-mono text-xs"
			/>
			{#if !liveMode}
				<Button size="sm" class="gap-2" onclick={() => (manual = convertHtmlToJsx(input))}>
					<Wand2 class="size-4" />
					Convert
				</Button>
			{/if}
		</div>

		<div class="grid gap-6 lg:grid-cols-2">
			<ToolPane title="HTML source" icon={Code2}>
				<Textarea
					bind:value={input}
					class="min-h-[22rem] flex-1 resize-none rounded-none border-0 bg-transparent p-4 font-mono text-body-sm focus-visible:ring-0"
					spellcheck={false}
				/>
			</ToolPane>

			<ToolPane title="JSX result" icon={Atom} copy={output || undefined}>
				{#if output}
					<Textarea
						value={output}
						readonly
						class="min-h-[22rem] flex-1 resize-none rounded-none border-0 bg-transparent p-4 font-mono text-body-sm text-foreground focus-visible:ring-0"
					/>
				{:else}
					<ToolEmpty icon={Wand2} title="Waiting for input" description="Paste HTML to see the JSX." />
				{/if}
			</ToolPane>
		</div>
	</div>
</ToolShell>
