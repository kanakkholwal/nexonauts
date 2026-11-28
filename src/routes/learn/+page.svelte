<script lang="ts">
import { ContentList, PageHero, SiteFrame } from "$lib/components/site";

let { data } = $props();

const items = $derived(
	data.languages.map((l) => ({
		href: `/learn/${l.code}`,
		title: l.name,
		description: l.tagline,
		meta: `${l.topicCount} ${l.topicCount === 1 ? "topic" : "topics"}`
	}))
);
</script>

<svelte:head>
	<title>Learn by example | Nexonauts</title>
	<meta
		name="description"
		content="Short, self-contained programs that show one idea at a time, with the explanation right next to the code."
	/>
</svelte:head>

<SiteFrame>
	<PageHero
		eyebrow="Learn"
		title="Learn by example"
		lede="Short, self-contained programs. One idea per page, with the explanation beside the code and the output underneath."
	/>

	<section class="mx-auto w-full max-w-4xl px-6 pt-16 pb-24">
		<ContentList {items} noun="languages" />
	</section>
</SiteFrame>
