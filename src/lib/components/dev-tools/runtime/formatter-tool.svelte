<script lang="ts">
import AlertCircle from "@tabler/icons-svelte/icons/alert-circle";
import ArrowRightLeft from "@tabler/icons-svelte/icons/exchange";
import Wand2 from "@tabler/icons-svelte/icons/wand";
import { toast } from "svelte-sonner";
import { Button } from "$lib/components/ui/button";
import { Textarea } from "$lib/components/ui/textarea";
import { formatBytes } from "$lib/format";
import type { IconComponent } from "$lib/icon";
import ToolEmpty from "./tool-empty.svelte";
import ToolPane from "./tool-pane.svelte";
import ToolShell from "./tool-shell.svelte";

export type FormatterStep = {
	label: string;
	icon: IconComponent;
	/** Throw to show the message in the output pane. */
	run: (source: string) => string;
	resultTitle: string;
	toast: string;
	/** Show original vs result size under the output. */
	showSavings?: boolean;
};

type Props = {
	title: string;
	description: string;
	icon: IconComponent;
	tags: string[];
	/** "JSON", "CSS": names the panes and empty states. */
	noun: string;
	inputIcon: IconComponent;
	placeholder: string;
	steps: [FormatterStep, ...FormatterStep[]];
};

let { title, description, icon, tags, noun, inputIcon, placeholder, steps }: Props = $props();

let input = $state("");
let output = $state("");
let error = $state("");
let active = $state<FormatterStep | null>(null);

const inputSize = $derived(new Blob([input]).size);
const outputSize = $derived(new Blob([output]).size);
const savings = $derived(
	inputSize > 0 ? (((inputSize - outputSize) / inputSize) * 100).toFixed(1) : "0.0"
);
const ok = $derived(Boolean(output) && !error);

function run(step: FormatterStep) {
	if (!input.trim()) return;
	error = "";
	try {
		output = step.run(input);
		active = step;
		toast.success(step.toast);
	} catch (err) {
		error = err instanceof Error ? err.message : `Invalid ${noun}`;
		output = "";
		active = null;
		toast.error(`Invalid ${noun}`);
	}
}

function clear() {
	input = "";
	output = "";
	error = "";
	active = null;
}
</script>

<ToolShell
	{title}
	{description}
	{icon}
	category="Web Tools"
	{tags}
	clearLabel="Clear workspace"
	canClear={Boolean(input)}
	onClear={clear}
>
	<div class="grid gap-6 lg:grid-cols-2">
		<ToolPane title={`Input ${noun}`} icon={inputIcon} meta={formatBytes(inputSize)}>
			<Textarea
				bind:value={input}
				{placeholder}
				class="min-h-[22rem] flex-1 resize-none rounded-none border-0 bg-transparent p-4 font-mono text-body-sm leading-relaxed focus-visible:ring-0"
				spellcheck={false}
			/>
			{#snippet footer()}
				<div class="flex gap-3">
					{#each steps as step, i (step.label)}
						{@const Icon = step.icon}
						<Button
							variant={i === 0 ? "default" : "secondary"}
							class="flex-1 gap-2"
							onclick={() => run(step)}
							disabled={!input}
						>
							<Icon class="size-4" />
							{step.label}
						</Button>
					{/each}
				</div>
			{/snippet}
		</ToolPane>

		<ToolPane
			title={error ? "Error" : (active?.resultTitle ?? "Output")}
			icon={inputIcon}
			meta={ok ? formatBytes(outputSize) : undefined}
			copy={ok ? output : undefined}
			footerVisible={ok && Boolean(active?.showSavings)}
		>
			{#if error}
				<ToolEmpty tone="destructive" icon={AlertCircle} title={`Invalid ${noun}`} description={error} />
			{:else if !output}
				<ToolEmpty icon={Wand2} title="Nothing yet" description={`Processed ${noun} will appear here.`} />
			{:else}
				<Textarea
					value={output}
					readonly
					class="min-h-[22rem] flex-1 resize-none rounded-none border-0 bg-transparent p-4 font-mono text-body-sm leading-relaxed text-foreground focus-visible:ring-0"
				/>
			{/if}
			{#snippet footer()}
				<div class="text-muted-foreground flex items-center justify-end gap-4 font-mono text-xs">
					<span>Original <span class="text-foreground">{formatBytes(inputSize)}</span></span>
					<ArrowRightLeft class="size-3 opacity-50" />
					<span>Result <span class="text-success">{formatBytes(outputSize)}</span></span>
					<span class="border-success/30 bg-success/15 text-success rounded border px-2 py-0.5 font-bold">
						-{savings}%
					</span>
				</div>
			{/snippet}
		</ToolPane>
	</div>
</ToolShell>
