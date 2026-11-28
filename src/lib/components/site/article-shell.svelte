<script lang="ts">
import IconMenu from "@tabler/icons-svelte/icons/menu-2";
import type { Snippet } from "svelte";
import { page } from "$app/state";
import Footer from "$lib/components/common/footer.svelte";
import IslandNav from "$lib/components/common/island-nav.svelte";
import { DocsNav, type DocsNavSection } from "$lib/components/ui/docs-nav";
import * as Sheet from "$lib/components/ui/sheet";
import { TableOfContents } from "$lib/components/ui/table-of-contents";
import type { TocItem } from "$lib/docs/pages";

type Props = {
	sections: DocsNavSection[];
	toc?: TocItem[];
	label?: string;
	children: Snippet;
};

let { sections, toc = [], label = "Documentation", children }: Props = $props();
let open = $state(false);
</script>

<!-- Sidebar, article and outline for docs, guides and lessons. Owns nav, footer and #main. -->
<IslandNav />

<main id="main" class="mx-auto flex max-w-7xl gap-10 px-6 pt-28 pb-24">
	{#if sections.length}
		<aside class="sticky top-24 hidden h-[calc(100dvh-8rem)] w-60 shrink-0 overflow-y-auto lg:block">
			<DocsNav {sections} {label} current={page.url.pathname} connector="curve" />
		</aside>
	{/if}

	<div class="min-w-0 flex-1">
		{#if sections.length}
			<button
				type="button"
				class="text-muted-foreground hover:text-foreground mb-6 inline-flex items-center gap-2 text-body-sm lg:hidden"
				onclick={() => (open = true)}
			>
				<IconMenu class="size-4" />
				Browse
			</button>
		{/if}

		<div class="flex gap-12">
			<div class="min-w-0 max-w-3xl flex-1">{@render children()}</div>
			{#if toc.length > 1}
				<aside class="sticky top-24 hidden h-fit w-56 shrink-0 xl:block">
					<TableOfContents items={toc} scrollOffset={96} />
				</aside>
			{/if}
		</div>
	</div>
</main>

<Sheet.Root bind:open>
	<Sheet.Content side="left" class="w-72 overflow-y-auto">
		<Sheet.Header>
			<Sheet.Title>{label}</Sheet.Title>
		</Sheet.Header>
		<div class="px-4 pb-6">
			<DocsNav
				{sections}
				{label}
				current={page.url.pathname}
				connector="curve"
				onNavigate={() => (open = false)}
			/>
		</div>
	</Sheet.Content>
</Sheet.Root>

<Footer />
