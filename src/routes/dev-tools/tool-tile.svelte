<script lang="ts">
import ArrowUpRight from "@tabler/icons-svelte/icons/arrow-up-right";
import { Badge } from "$lib/components/ui/badge";
import { Card } from "$lib/components/ui/card";
import { categoryIcon } from "./icons";
import type { DevTool } from "./tools";

type Props = {
	tool: DevTool;
	/** Position in the grid. Staggers the entrance; omit for no animation delay. */
	index?: number;
};

let { tool, index = 0 }: Props = $props();
const Icon = $derived(categoryIcon(tool.category));
</script>

<li class="tile" style="--i: {Math.min(index, 8)}">
	<a
		href="/dev-tools/{tool.slug}"
		class="group block h-full rounded-2xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
	>
		<!-- Framed card: a grey rim holding a page-coloured well, the same step the homepage tiles use. -->
		<Card variant="secondary" interactive class="h-full gap-0 p-1.5 py-1.5">
			<div class="rounded-xl bg-background p-4">
				<div class="flex items-center justify-between gap-3">
					<Badge variant="secondary" class="gap-1.5">
						<Icon class="size-3.5" aria-hidden="true" />
						{tool.category}
					</Badge>
					<ArrowUpRight
						class="size-4 text-muted-foreground transition-[color,transform] duration-(--duration-ui) ease-(--ease-out) group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground motion-reduce:transition-none"
						aria-hidden="true"
					/>
				</div>

				<div class="mt-5 space-y-1 rounded-lg bg-muted p-3 font-mono text-caption leading-snug">
					<p class="truncate text-muted-foreground">{tool.sample.from}</p>
					<p class="truncate text-foreground"><span aria-hidden="true">→ </span>{tool.sample.to}</p>
				</div>
			</div>

			<div class="flex flex-1 flex-col px-3 pt-4 pb-3">
				<h2 class="font-heading text-body-lg font-medium text-foreground">{tool.title}</h2>
				<p class="mt-1.5 text-body-sm text-pretty text-muted-foreground">{tool.description}</p>
				<p class="mt-auto flex flex-wrap gap-1.5 pt-4">
					{#each tool.tags as tag (tag)}
						<Badge variant="outline" size="sm">{tag}</Badge>
					{/each}
				</p>
			</div>
		</Card>
	</a>
</li>

<style>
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
