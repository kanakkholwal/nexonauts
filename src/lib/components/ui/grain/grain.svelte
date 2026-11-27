<script lang="ts">
import { cn } from "$lib/utils";

type Props = {
	/** Grain opacity, 0 to 1. */
	strength?: number;
	/** Tile edge in px. Larger reads coarser. */
	size?: number;
	/** A soft neutral glow from the top edge, under the grain. */
	glow?: boolean;
	class?: string;
};
let { strength = 0.5, size = 180, glow = false, class: className }: Props = $props();

// One seamless feTurbulence tile, rendered once and repeated. Static: nothing animates.
const tile = $derived(
	`url("data:image/svg+xml,${encodeURIComponent(
		`<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`
	)}")`
);
</script>

<div class={cn("pointer-events-none absolute inset-0 overflow-clip", className)} aria-hidden="true">
	{#if glow}
		<div
			class="absolute inset-0"
			style="background: radial-gradient(60% 70% at 50% 0%, color-mix(in oklab, var(--foreground) 7%, transparent), transparent 70%)"
		></div>
	{/if}
	<div
		class="absolute inset-0 [--k:0.55] mix-blend-soft-light opacity-[calc(var(--s)*var(--k))] dark:[--k:0.28]"
		style:background-image={tile}
		style:background-size="{size}px {size}px"
		style:--s={strength}
	></div>
</div>
