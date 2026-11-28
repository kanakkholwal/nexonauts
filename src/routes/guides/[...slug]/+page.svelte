<script lang="ts">
import { ArticleBody, ArticleShell } from "$lib/components/site";

let { data } = $props();
</script>

<svelte:head>
	<title>{data.title} | Guides | Nexonauts</title>
	{#if data.description}
		<meta name="description" content={data.description} />
	{/if}
</svelte:head>

<ArticleShell
	sections={[{ id: "guides", label: "Guides", items: data.nav }]}
	toc={data.toc}
	label="Guides"
>
	<ArticleBody
		crumbs={[{ label: "Guides", href: "/guides" }]}
		title={data.title}
		description={data.description}
		content={data.content}
		prev={data.prev}
		next={data.next}
	/>
</ArticleShell>
