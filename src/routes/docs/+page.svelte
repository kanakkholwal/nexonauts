<script lang="ts">
import Card from "$lib/components/docs/card.svelte";
</script>

<svelte:head>
	<title>Docs | Nexonauts</title>
	<meta
		name="description"
		content="References for the packages and templates behind Nexonauts, plus guides and lessons."
	/>
</svelte:head>

<article class="max-w-3xl">
	<p class="text-muted-foreground text-caption font-semibold tracking-wide uppercase">Docs</p>
	<h1 class="text-foreground mt-2 text-4xl font-bold tracking-tight sm:text-5xl">Documentation</h1>
	<p class="text-muted-foreground mt-3 text-body">
		References for the packages and templates we publish, and the longer writing around them.
	</p>

	<div class="mt-10 grid gap-3 sm:grid-cols-2">
		<Card title="Packages" href="/docs/packages">
			Reusable libraries for Markdown, PDFs, editors and domains.
		</Card>
		<Card title="Templates" href="/docs/templates">
			Starting points for mail, crawlers and package repos.
		</Card>
		<Card title="Guides" href="/guides">Longer walkthroughs, written while building.</Card>
		<Card title="Lessons" href="/learn">Short programs, one idea each.</Card>
	</div>
</article>
