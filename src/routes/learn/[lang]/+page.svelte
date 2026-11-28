<script lang="ts">
import { ContentList, PageHero, SiteFrame } from "$lib/components/site";

let { data } = $props();

const items = $derived(
	data.topics.map((t) => ({
		href: `/learn/${data.lang}/${t.topicSlug}`,
		title: t.title,
		description: t.description,
		tags: t.tags
	}))
);
</script>

<svelte:head>
	<title>{data.langName} by example | Nexonauts</title>
	<meta
		name="description"
		content={`Short, focused ${data.langName} programs. One idea per page.`}
	/>
</svelte:head>

<SiteFrame>
	<PageHero
		eyebrow="Lessons"
		title={`${data.langName} by example`}
		lede="Each topic is one program, broken into steps. Explanation on the left, code on the right."
	/>

	<section class="mx-auto w-full max-w-4xl px-6 pt-16 pb-24">
		<ContentList {items} numbered noun="topics" />
	</section>
</SiteFrame>
