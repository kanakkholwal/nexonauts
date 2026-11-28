<script lang="ts">
import MagnifyingGlass from "@tabler/icons-svelte/icons/search";
import { appConfig } from "@/project.config";
import { Badge } from "$lib/components/ui/badge";
import { Button } from "$lib/components/ui/button";
import { Card } from "$lib/components/ui/card";
import {
	Empty,
	EmptyContent,
	EmptyDescription,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle
} from "$lib/components/ui/empty";
import { NotchedShelf } from "$lib/components/ui/notched-shelf";
import { SearchInput } from "$lib/components/ui/search-input";
import { ToggleGroup, ToggleGroupItem } from "$lib/components/ui/toggle-group";
import { categoryIcon } from "./icons";
import ToolTile from "./tool-tile.svelte";
import { devToolCategories, devTools } from "./tools";

let query = $state("");
let selected = $state("All");
// A single toggle group can be cleared by re-clicking; that means "All".
const activeCategory = $derived(selected || "All");

const filtered = $derived(
	devTools.filter((tool) => {
		const matchesCategory = activeCategory === "All" || tool.category === activeCategory;
		const q = query.trim().toLowerCase();
		const matchesQuery =
			q === "" ||
			tool.title.toLowerCase().includes(q) ||
			tool.description.toLowerCase().includes(q) ||
			tool.tags.some((t) => t.toLowerCase().includes(q));
		return matchesCategory && matchesQuery;
	})
);

// Counts sit next to the filter so the index says how big it is before you click.
const countFor = (category: string) =>
	category === "All" ? devTools.length : devTools.filter((t) => t.category === category).length;

// Grouped by category only while nothing narrows the list; a filtered list is one run.
const groups = $derived(
	activeCategory === "All" && query.trim() === ""
		? devToolCategories
				.filter((c) => c !== "All")
				.map((category) => ({ category, tools: filtered.filter((t) => t.category === category) }))
		: [{ category: "", tools: filtered }]
);

const filtering = $derived(query.trim() !== "" || activeCategory !== "All");
const seamLabel = $derived(
	filtering ? `${filtered.length} of ${devTools.length} tools` : `${devTools.length} tools`
);

const HERO_SAMPLES = [
	"json-minifier-tool",
	"image-to-webp-convertor",
	"html-to-jsx-convertor",
	"meta-tag-generator"
];
const heroSamples = HERO_SAMPLES.map((slug) => devTools.find((t) => t.slug === slug)).filter(
	(t): t is (typeof devTools)[number] => t !== undefined
);

const title = "Dev tools · Nexonauts";
const description =
	"Single purpose browser utilities for the small jobs that interrupt real work. Each one runs in the page.";
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href="{appConfig.url}/dev-tools" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
</svelte:head>

<section class="relative isolate overflow-clip bg-muted" aria-labelledby="tools-title">
	<div
		class="mx-auto grid w-full max-w-page gap-14 px-5 pt-32 pb-16 sm:px-10 md:pt-40 md:pb-24 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:px-14"
	>
		<div class="enter-group">
			<Badge variant="secondary" class="enter gap-2">
				<span class="size-1.5 rounded-full bg-success" aria-hidden="true"></span>
				Free, runs in your browser, nothing uploaded
			</Badge>
			<h1
				id="tools-title"
				class="enter mt-5 max-w-[16ch] text-heading-lg font-medium text-balance md:text-display"
			>
				Small jobs, done in the tab
			</h1>
			<p class="enter mt-5 max-w-[50ch] text-body-lg text-pretty text-muted-foreground">
				Single purpose utilities for the work that interrupts real work. Open one, do the thing,
				close the tab.
			</p>

			<div class="enter mt-8 flex flex-col gap-4">
				<SearchInput label="Search tools" bind:value={query} shortcut="/" class="w-full max-w-sm" />
				<ToggleGroup bind:value={selected} type="single" variant="outline" size="lg" label="Category">
					{#each devToolCategories as category (category)}
						<ToggleGroupItem value={category}>
							{category}
							<span class="font-mono text-caption tabular-nums opacity-65">{countFor(category)}</span>
						</ToggleGroupItem>
					{/each}
				</ToggleGroup>
			</div>
		</div>

		<!-- Real samples from the catalogue: what goes in, what comes out. -->
		<Card variant="secondary" class="enter hidden gap-0 bg-background/60 p-1.5 py-1.5 lg:block" aria-hidden="true">
			<ul class="divide-y divide-border rounded-xl bg-background">
				{#each heroSamples as tool (tool.slug)}
					{@const Icon = categoryIcon(tool.category)}
					<li class="flex items-center gap-4 px-4 py-4">
						<span class="grid size-9 shrink-0 place-items-center rounded-md bg-muted text-foreground">
							<Icon class="size-4" />
						</span>
						<div class="min-w-0 flex-1">
							<p class="text-body-sm font-medium text-foreground">{tool.title}</p>
							<p class="mt-0.5 truncate font-mono text-caption text-muted-foreground">
								{tool.sample.from}
							</p>
							<p class="truncate font-mono text-caption text-foreground">
								<span>→ </span>{tool.sample.to}
							</p>
						</div>
					</li>
				{/each}
			</ul>
		</Card>
	</div>
</section>

<section class="relative isolate bg-background pt-16 pb-16 md:pt-24 md:pb-24">
	<!-- The seam the homepage uses between two surfaces, carrying the live count. -->
	<div class="pointer-events-none absolute inset-x-0 top-0 hidden md:block">
		<NotchedShelf fill="text-muted" align="start">
			<p
				class="px-5 font-mono text-caption tracking-wider whitespace-nowrap text-muted-foreground uppercase tabular-nums"
			>
				{seamLabel}
			</p>
		</NotchedShelf>
	</div>

	{#if filtered.length === 0}
		<Empty class="py-32 md:pt-40">
			<EmptyHeader>
				<EmptyMedia variant="icon"><MagnifyingGlass aria-hidden="true" /></EmptyMedia>
				<EmptyTitle>Nothing matches that</EmptyTitle>
				<EmptyDescription>Try a shorter word, or clear the category.</EmptyDescription>
			</EmptyHeader>
			<EmptyContent>
				<Button
					variant="outline"
					size="sm"
					onclick={() => {
						query = "";
						selected = "All";
					}}
				>
					Clear the filters
				</Button>
			</EmptyContent>
		</Empty>
	{:else}
		<div class="mx-auto w-full max-w-page space-y-14 px-5 sm:px-10 lg:px-14">
			{#each groups as group (group.category)}
				<div>
					{#if group.category}
						<h2
							class="mb-4 flex items-baseline gap-3 font-mono text-caption tracking-wider text-muted-foreground uppercase"
						>
							{group.category}
							<span class="tabular-nums opacity-65">{group.tools.length}</span>
						</h2>
					{/if}
					<ul class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
						{#each group.tools as tool, i (tool.slug)}
							<ToolTile {tool} index={i} />
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	{/if}
</section>

<style>
	/* Entrance without a hidden resting state: with no JS the hero simply sits. */
	@media (prefers-reduced-motion: no-preference) {
		.enter {
			transition:
				opacity var(--duration-enter) var(--ease-out),
				transform var(--duration-enter) var(--ease-out);
		}
		.enter-group > :nth-child(2) {
			transition-delay: 70ms;
		}
		.enter-group > :nth-child(3) {
			transition-delay: 140ms;
		}
		.enter-group > :nth-child(4) {
			transition-delay: 210ms;
		}
		@starting-style {
			.enter {
				opacity: 0;
				transform: translateY(14px);
			}
		}
	}
</style>
