<script lang="ts">
import IconChevronRight from "@tabler/icons-svelte/icons/chevron-right";
import { Button } from "$lib/components/ui/button";
import type { Product } from "$lib/data/products";
import { cn } from "$lib/utils";
import { DocviaDemo, GlyphtexDemo, OrbitDemo, RecastDemo } from "./stage";

type Props = { product: Product & { href: string }; flip?: boolean };
let { product, flip = false }: Props = $props();

const demos = { recast: RecastDemo, orbit: OrbitDemo, glyphtex: GlyphtexDemo, docvia: DocviaDemo };
const Demo = $derived(demos[product.slug as keyof typeof demos]);
</script>

<section
	id="row-{product.slug}"
	aria-labelledby="row-{product.slug}-title"
	class="mx-auto w-full max-w-page scroll-mt-20 px-5 py-16 sm:px-10 md:py-24 lg:px-14"
>
	<div
		class={cn(
			"grid items-center gap-10 md:gap-16",
			flip
				? "md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]"
				: "md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
		)}
	>
		<div class={cn("min-w-0", flip && "md:order-2")}>
			<h2
				id="row-{product.slug}-title"
				class="text-heading-lg font-medium text-balance lg:text-display"
				style:view-transition-name="product-{product.slug}"
			>
				{product.category}
				<span class="text-muted-foreground">{product.qualifier}</span>
			</h2>
			<p class="mt-4 max-w-[44ch] text-body-lg text-pretty text-muted-foreground">{product.line}</p>
			<div class="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
				<Button href={product.href} target="_blank" rel="noopener noreferrer" size="xl">
					{product.actionLabel ?? `Open ${product.name}`}
				</Button>
				{#if product.repo}
					<a
						href={product.repo}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex h-11 items-center gap-1 rounded-lg text-body-sm font-medium text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
					>
						Repository
						<IconChevronRight class="size-4" aria-hidden="true" />
					</a>
				{/if}
			</div>
		</div>

		<div class={cn("min-w-0 max-md:order-first", flip && "md:order-1")}>
			<Demo />
		</div>
	</div>
</section>
