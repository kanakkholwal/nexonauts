<script lang="ts">
import CodeXml from "@tabler/icons-svelte/icons/code";
import ArrowRightLeft from "@tabler/icons-svelte/icons/exchange";
import FileCode from "@tabler/icons-svelte/icons/file-code";
import RefreshCcw from "@tabler/icons-svelte/icons/refresh";
import { Textarea } from "$lib/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "$lib/components/ui/toggle-group";
import ToolEmpty from "./tool-empty.svelte";
import ToolPane from "./tool-pane.svelte";
import ToolShell from "./tool-shell.svelte";

const ENCODE: [string, string][] = [
	["&", "&amp;"],
	["<", "&lt;"],
	[">", "&gt;"],
	['"', "&quot;"],
	["'", "&#039;"]
];

let input = $state("");
let mode = $state<"encode" | "decode">("encode");

// Decode runs the table in reverse with & last, so "&amp;lt;" becomes "&lt;" and not "<".
const output = $derived.by(() => {
	if (mode === "encode") return ENCODE.reduce((s, [raw, ent]) => s.replaceAll(raw, ent), input);
	return [...ENCODE].reverse().reduce((s, [raw, ent]) => s.replaceAll(ent, raw), input);
});
</script>

<ToolShell
	title="HTML Entity Encoder"
	description="Escape raw markup for safe display, or decode HTML entities back into source."
	icon={CodeXml}
	category="Web Tools"
	tags={["html", "entities", "escape", "decode"]}
	clearLabel="Clear"
	canClear={Boolean(input)}
	onClear={() => (input = "")}
>
	<div class="space-y-6">
		<ToggleGroup bind:value={mode} type="single" variant="outline" size="lg" label="Direction">
			<ToggleGroupItem value="encode">Encode</ToggleGroupItem>
			<ToggleGroupItem value="decode">Decode</ToggleGroupItem>
		</ToggleGroup>

		<div class="grid gap-6 lg:grid-cols-2">
			<ToolPane title={mode === "encode" ? "Raw HTML input" : "Escaped string input"} icon={FileCode}>
				<Textarea
					bind:value={input}
					class="min-h-[22rem] flex-1 resize-none rounded-none border-0 bg-transparent p-4 font-mono text-body-sm focus-visible:ring-0"
					spellcheck={false}
					placeholder={mode === "encode" ? "<div>markup</div>" : "&lt;div&gt;markup&lt;/div&gt;"}
				/>
			</ToolPane>

			<ToolPane
				title={mode === "encode" ? "Escaped output" : "Decoded HTML"}
				icon={ArrowRightLeft}
				copy={output || undefined}
			>
				{#if !output}
					<ToolEmpty icon={RefreshCcw} title="Nothing yet" description="The result will appear here." />
				{:else}
					<Textarea
						value={output}
						readonly
						class="min-h-[22rem] flex-1 resize-none rounded-none border-0 bg-transparent p-4 font-mono text-body-sm text-foreground focus-visible:ring-0"
					/>
				{/if}
			</ToolPane>
		</div>
	</div>
</ToolShell>
