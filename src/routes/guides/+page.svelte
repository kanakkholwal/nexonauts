<script lang="ts">
import { ContentList, PageHero, SiteFrame } from "$lib/components/site";

let { data } = $props();

const items = $derived(
	data.pages.map((p) => ({
		href: `/guides/${p.slugs.join("/")}`,
		title: p.title,
		description: p.description,
		tags: p.tags
	}))
);
</script>

<svelte:head>
	<title>Guides | Nexonauts</title>
	<meta
		name="description"
		content="Topic-by-topic walkthroughs of the languages, patterns, and tools we actually reach for."
	/>
</svelte:head>

<SiteFrame>
	<PageHero
		eyebrow="Guides"
		title="Longer-form walkthroughs"
		lede="Written while building the products. Code on one side, why it works on the other."
	/>

	<section class="mx-auto w-full max-w-4xl px-6 pt-16 pb-24">
		<ContentList {items} filterable noun="guides" />
	</section>
</SiteFrame>
