<script lang="ts">
import ArrowRight from "@tabler/icons-svelte/icons/arrow-right";
import { Badge } from "$lib/components/ui/badge";
import { categoryIcon } from "./icons";
import type { DevTool } from "./tools";

type Props = {
	tool: DevTool;
	/** Zero-based position. Shows the ghost numeral and staggers the entrance. */
	index?: number;
};

let { tool, index }: Props = $props();
const Icon = $derived(categoryIcon(tool.category));
</script>

<li
	class="tile relative isolate overflow-clip bg-background"
	style={index === undefined ? undefined : `--i: ${Math.min(index, 8)}`}
>
	<a
		href="/dev-tools/{tool.slug}"
		class="group flex h-full flex-col px-5 py-9 transition-colors duration-(--duration-ui) ease-(--ease-out) hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none motion-reduce:transition-none sm:px-7"
	>
		{#if index !== undefined}
			<span class="ghost" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
		{/if}

		<div class="flex items-center justify-between">
			<span
				class="grid size-10 place-items-center rounded-md border border-border text-foreground"
				aria-hidden="true"
			>
				<Icon class="size-4.5" />
			</span>
			<ArrowRight
				class="size-4 text-muted-foreground transition-transform duration-(--duration-ui) ease-(--ease-out) group-hover:translate-x-0.5 motion-reduce:transition-none"
				aria-hidden="true"
			/>
		</div>

		<p class="mt-7 font-mono text-caption tracking-wider text-muted-foreground uppercase">
			{tool.category}
		</p>
		<h2 class="mt-2 font-heading text-body-lg font-medium text-foreground">{tool.title}</h2>
		<p class="mt-2 text-body-sm text-pretty text-muted-foreground">{tool.description}</p>

		<p class="mt-auto flex flex-wrap gap-1.5 pt-8">
			{#each tool.tags as tag (tag)}
				<Badge variant="outline" size="sm">{tag}</Badge>
			{/each}
		</p>
	</a>
</li>

<style>
	/* The chapter numeral from the homepage, at cell scale. */
	.ghost {
		position: absolute;
		right: -0.06em;
		bottom: -0.3em;
		z-index: -1;
		font-family: var(--font-heading);
		font-size: 8.5rem;
		font-weight: 500;
		line-height: 1;
		color: color-mix(in srgb, var(--foreground) 4%, transparent);
		user-select: none;
	}

	/* Entrance without a hidden resting state: with no JS the grid simply sits. */
	@media (prefers-reduced-motion: no-preference) {
		.tile {
			transition:
				opacity var(--duration-enter) var(--ease-out),
				transform var(--duration-enter) var(--ease-out);
			transition-delay: calc(40ms * var(--i, 0));
		}
		@starting-style {
			.tile {
				opacity: 0;
				transform: translateY(14px);
			}
		}
	}
</style>
