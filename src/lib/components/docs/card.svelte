<script lang="ts">
import ArrowUpRight from "@tabler/icons-svelte/icons/arrow-up-right";
import type { Snippet } from "svelte";

let { title, href, children }: { title: string; href?: string; children?: Snippet } = $props();
</script>

<svelte:element
	this={href ? "a" : "div"}
	{href}
	class="group bg-card text-card-foreground flex flex-col gap-1.5 rounded-xl p-5 shadow-sm transition-[translate,box-shadow] duration-200 ease-out hover:-translate-y-0.5"
>
	<span class="flex items-center justify-between gap-2 text-body font-semibold">
		{title}
		{#if href}
			<ArrowUpRight
				class="text-muted-foreground size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
			/>
		{/if}
	</span>
	<span class="text-muted-foreground text-body-sm [&_p]:m-0">{@render children?.()}</span>
</svelte:element>
