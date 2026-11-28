<script lang="ts">
import MagnifyingGlass from "@tabler/icons-svelte/icons/search";
import { appConfig } from "@/project.config";
import { PageHero } from "$lib/components/site";
import { Button } from "$lib/components/ui/button";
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

<PageHero
	eyebrow="Dev tools"
	title="Small jobs, done in the tab"
	lede="Single purpose utilities for the work that interrupts real work. Each one runs in the page and keeps your file on your machine."
>
	<!-- The controls stay on the tinted band; the seam below divides them from the results. -->
	<div class="flex flex-col gap-4 md:flex-row md:items-center md:gap-6">
		<SearchInput label="Search tools" bind:value={query} shortcut="/" class="w-full md:max-w-xs" />

		<ToggleGroup bind:value={selected} type="single" variant="outline" size="lg" label="Category" class="md:ml-auto">
			{#each devToolCategories as category (category)}
				<ToggleGroupItem value={category}>
					{category}
					<span class="font-mono text-caption tabular-nums opacity-65">{countFor(category)}</span>
				</ToggleGroupItem>
			{/each}
		</ToggleGroup>
	</div>
</PageHero>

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

			<p class="py-6 font-mono text-caption text-muted-foreground">
				Every one of them runs in your browser. Nothing you open here is uploaded.
			</p>
		</div>
	{/if}
</section>
