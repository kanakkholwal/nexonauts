<script lang="ts">
import { ArticleBody } from "$lib/components/site";

let { data } = $props();

const sectionLabel = $derived(data.section === "packages" ? "Packages" : "Templates");
const crumbs = $derived(
	data.slugs.length === 1
		? [{ label: "Docs", href: "/docs" }]
		: [
				{ label: "Docs", href: "/docs" },
				{ label: sectionLabel, href: `/docs/${data.section}` }
			]
);
</script>

<svelte:head>
	<title>{data.title} | {sectionLabel} | Nexonauts Docs</title>
	{#if data.description}
		<meta name="description" content={data.description} />
	{/if}
</svelte:head>

<ArticleBody {crumbs} title={data.title} description={data.description} content={data.content} />
