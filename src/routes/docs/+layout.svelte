<script lang="ts">
import { page } from "$app/state";
import { ArticleShell } from "$lib/components/site";

let { data, children } = $props();

const sections = $derived([
	{ id: "overview", label: "Overview", href: "/docs" },
	...data.nav.map((s) => ({ ...s, count: s.items.length }))
]);
</script>

<ArticleShell {sections} toc={page.data.toc}>
	{@render children()}
</ArticleShell>
