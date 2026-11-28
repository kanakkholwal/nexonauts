<script lang="ts">
import { Renderer } from "@docvia/renderer-svelte";
import { TableOfContents } from "$lib/components/ui/table-of-contents";
import { guideRegistry } from "$lib/guides/registry";

let { data } = $props();
const sectionLabel = $derived(data.section === "packages" ? "Packages" : "Templates");
</script>

<svelte:head>
	<title>{data.title} | {sectionLabel} | Nexonauts Docs</title>
	{#if data.description}
		<meta name="description" content={data.description} />
	{/if}
</svelte:head>

<div class="flex gap-12">
	<article class="prose prose-zinc dark:prose-invert min-w-0 max-w-3xl flex-1">
		<header class="not-prose mb-8">
			<a
				href={`/docs/${data.section}`}
				class="text-muted-foreground hover:text-foreground text-caption font-semibold tracking-wide uppercase transition-colors"
			>
				{sectionLabel}
			</a>
			<h1 class="text-foreground mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
				{data.title}
			</h1>
			{#if data.description}
				<p class="text-muted-foreground mt-3 text-body">{data.description}</p>
			{/if}
		</header>

		<Renderer nodes={data.content} registry={guideRegistry} />
	</article>

	{#if data.toc.length > 1}
		<aside class="sticky top-24 hidden h-fit w-56 shrink-0 xl:block">
			<TableOfContents items={data.toc} scrollOffset={96} />
		</aside>
	{/if}
</div>
