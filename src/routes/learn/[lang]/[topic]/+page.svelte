<script lang="ts">
import { ArticleBody, ArticleShell } from "$lib/components/site";

let { data } = $props();
</script>

<svelte:head>
	<title>{data.title} | {data.langName} by example | Nexonauts</title>
	{#if data.description}
		<meta name="description" content={data.description} />
	{/if}
</svelte:head>

<ArticleShell
	sections={[{ id: data.lang, label: `${data.langName} by example`, items: data.nav }]}
	toc={data.toc}
	label="Lessons"
>
	<ArticleBody
		crumbs={[
			{ label: "Lessons", href: "/learn" },
			{ label: data.langName, href: `/learn/${data.lang}` }
		]}
		title={data.title}
		description={data.description}
		content={data.content}
		prev={data.prev}
		next={data.next}
	/>
</ArticleShell>
