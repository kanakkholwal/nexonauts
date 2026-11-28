<script lang="ts">
import type { Snippet } from "svelte";
import { Badge } from "$lib/components/ui/badge";
import { CopyButton } from "$lib/components/ui/copy-button";
import type { IconComponent } from "$lib/icon";
import { cn } from "$lib/utils";

type Props = {
	title: string;
	icon?: IconComponent;
	/** Small outlined badge after the title, e.g. a byte size. */
	meta?: string;
	/** When set, a copy button appears in the header. */
	copy?: string;
	/** Header slot for tool-specific controls. */
	actions?: Snippet;
	/** Pinned under the body, for the primary buttons or a stats row. */
	footer?: Snippet;
	/** Hide the footer bar while it has nothing to show. */
	footerVisible?: boolean;
	children: Snippet;
	class?: string;
};

let {
	title,
	icon: Icon,
	meta,
	copy,
	actions,
	footer,
	footerVisible = true,
	children,
	class: className
}: Props = $props();
</script>

<section class={cn("bg-card flex min-h-[28rem] flex-col overflow-hidden rounded-xl border border-border", className)}>
	<header class="bg-paper flex h-12 shrink-0 items-center justify-between gap-3 border-b border-border px-4">
		<h2 class="text-muted-foreground flex min-w-0 items-center gap-2 text-body-sm font-medium">
			{#if Icon}<Icon class="size-4 shrink-0" aria-hidden="true" />{/if}
			<span class="truncate">{title}</span>
			{#if meta}<Badge variant="outline" size="sm">{meta}</Badge>{/if}
		</h2>
		<div class="flex items-center gap-2">
			{@render actions?.()}
			{#if copy}<CopyButton text={copy} />{/if}
		</div>
	</header>

	<div class="flex min-h-0 flex-1 flex-col">{@render children()}</div>

	{#if footer && footerVisible}
		<footer class="bg-paper shrink-0 border-t border-border p-4">{@render footer()}</footer>
	{/if}
</section>
