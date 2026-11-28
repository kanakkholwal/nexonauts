<script lang="ts">
import ArrowRight from "@tabler/icons-svelte/icons/arrow-right";
import MagnifyingGlass from "@tabler/icons-svelte/icons/search";
import { Badge } from "$lib/components/ui/badge";
import { Button } from "$lib/components/ui/button";
import {
	Empty,
	EmptyContent,
	EmptyDescription,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle
} from "$lib/components/ui/empty";
import { SearchInput } from "$lib/components/ui/search-input";
import { ToggleGroup, ToggleGroupItem } from "$lib/components/ui/toggle-group";

export type ContentItem = {
	href: string;
	title: string;
	description?: string | null;
	tags?: string[];
	/** Small caption after the title, e.g. a topic count. */
	meta?: string;
};

type Props = {
	items: ContentItem[];
	/** Number each row, for ordered series such as lessons. */
	numbered?: boolean;
	/** Add a search box and a tag filter above the list. */
	filterable?: boolean;
	noun?: string;
};

let { items, numbered = false, filterable = false, noun = "entries" }: Props = $props();

let query = $state("");
let selected = $state("All");

const tags = $derived(["All", ...new Set(items.flatMap((i) => i.tags ?? []))]);
const activeTag = $derived(selected || "All");
const shown = $derived(
	items.filter((item) => {
		const q = query.trim().toLowerCase();
		const matchesQuery =
			q === "" ||
			item.title.toLowerCase().includes(q) ||
			(item.description ?? "").toLowerCase().includes(q);
		return matchesQuery && (activeTag === "All" || (item.tags ?? []).includes(activeTag));
	})
);

function clear() {
	query = "";
	selected = "All";
}
</script>

{#if filterable && items.length > 1}
	<div class="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:gap-6">
		<SearchInput label={`Search ${noun}`} bind:value={query} class="w-full md:max-w-xs" />
		{#if tags.length > 2}
			<ToggleGroup bind:value={selected} type="single" variant="outline" size="lg" label="Tag" class="md:ml-auto">
				{#each tags as tag (tag)}
					<ToggleGroupItem value={tag}>{tag}</ToggleGroupItem>
				{/each}
			</ToggleGroup>
		{/if}
	</div>
{/if}

{#if items.length === 0}
	<Empty>
		<EmptyHeader>
			<EmptyTitle>No {noun} yet</EmptyTitle>
			<EmptyDescription>Check back soon.</EmptyDescription>
		</EmptyHeader>
	</Empty>
{:else if shown.length === 0}
	<Empty>
		<EmptyHeader>
			<EmptyMedia variant="icon"><MagnifyingGlass aria-hidden="true" /></EmptyMedia>
			<EmptyTitle>Nothing matches that</EmptyTitle>
			<EmptyDescription>Try a shorter word, or clear the tag.</EmptyDescription>
		</EmptyHeader>
		<EmptyContent>
			<Button variant="outline" size="sm" onclick={clear}>Clear the filters</Button>
		</EmptyContent>
	</Empty>
{:else}
	<ul class="divide-y divide-border border-y border-border">
		{#each shown as item, i (item.href)}
			<li>
				<a
					href={item.href}
					class="group flex items-start justify-between gap-6 py-6 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
				>
					<div class="flex min-w-0 items-start gap-4">
						{#if numbered}
							<span
								class="text-muted-foreground mt-0.5 font-mono text-caption tabular-nums"
								aria-hidden="true"
							>
								{String(i + 1).padStart(2, "0")}
							</span>
						{/if}
						<div class="min-w-0">
							<div class="flex flex-wrap items-baseline gap-x-3">
								<h2 class="font-heading text-subheading font-medium tracking-tight text-foreground">
									{item.title}
								</h2>
								{#if item.meta}
									<span class="text-caption text-muted-foreground">{item.meta}</span>
								{/if}
							</div>
							{#if item.description}
								<p class="mt-2 max-w-[60ch] text-body-sm text-muted-foreground">{item.description}</p>
							{/if}
							{#if item.tags?.length}
								<p class="mt-3 flex flex-wrap gap-1.5">
									{#each item.tags as tag (tag)}
										<Badge variant="outline" size="sm">{tag}</Badge>
									{/each}
								</p>
							{/if}
						</div>
					</div>
					<ArrowRight
						class="mt-1.5 size-4 shrink-0 text-muted-foreground transition-[color,transform] duration-(--duration-ui) ease-(--ease-out) group-hover:translate-x-0.5 group-hover:text-foreground motion-reduce:transition-none"
						aria-hidden="true"
					/>
				</a>
			</li>
		{/each}
	</ul>
{/if}
