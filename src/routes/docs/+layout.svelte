<script lang="ts">
import IconMenu from "@tabler/icons-svelte/icons/menu-2";
import { page } from "$app/state";
import Footer from "$lib/components/common/footer.svelte";
import IslandNav from "$lib/components/common/island-nav.svelte";
import { DocsNav } from "$lib/components/ui/docs-nav";
import * as Sheet from "$lib/components/ui/sheet";

let { data, children } = $props();
let open = $state(false);

const sections = $derived([
	{ id: "overview", label: "Overview", href: "/docs" },
	...data.nav.map((s) => ({ ...s, count: s.items.length }))
]);
</script>

<IslandNav />

<div class="mx-auto flex max-w-7xl gap-10 px-6 pt-28 pb-24">
	<aside class="sticky top-24 hidden h-[calc(100dvh-8rem)] w-60 shrink-0 overflow-y-auto lg:block">
		<DocsNav {sections} current={page.url.pathname} connector="curve" />
	</aside>

	<div class="min-w-0 flex-1">
		<button
			type="button"
			class="text-muted-foreground hover:text-foreground mb-6 inline-flex items-center gap-2 text-body-sm lg:hidden"
			onclick={() => (open = true)}
		>
			<IconMenu class="size-4" />
			Browse docs
		</button>
		{@render children()}
	</div>
</div>

<Sheet.Root bind:open>
	<Sheet.Content side="left" class="w-72 overflow-y-auto">
		<Sheet.Header>
			<Sheet.Title>Docs</Sheet.Title>
		</Sheet.Header>
		<div class="px-4 pb-6">
			<DocsNav
				{sections}
				current={page.url.pathname}
				connector="curve"
				onNavigate={() => (open = false)}
			/>
		</div>
	</Sheet.Content>
</Sheet.Root>

<Footer />
