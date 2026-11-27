<script lang="ts">
import { Grain } from "$lib/components/ui/grain";
import type { Product, ProductSlug } from "$lib/data/products";
import { cn } from "$lib/utils";
import ProjectSection from "./project-section.svelte";

type Props = { products: Array<Product & { href: string }> };
let { products }: Props = $props();

// [x vw, y vh, scale, opacity] for three neutral pools and one violet pool.
type Pool = [number, number, number, number];
type Composition = [Pool, Pool, Pool, Pool];

// Decision (product): one light field for every product; only the composition changes, and it
// points at what the product does. The copy column (left third) is kept calm in every one.
const compositions: Partial<Record<ProductSlug, Composition>> = {
	recast: [[68, 50, 0.5, 1], [70, 52, 0.95, 0.5], [70, 50, 0.3, 0.4], [70, 50, 0.5, 0]],
	orbit: [[58, 38, 0.6, 0.8], [69, 50, 0.6, 0.8], [80, 62, 0.6, 0.8], [69, 50, 0.5, 0]],
	glyphtex: [[44, 82, 1.4, 0.7], [78, 80, 1.4, 0.7], [62, 72, 1, 0.4], [62, 72, 0.5, 0]],
	docvia: [[54, 56, 0.7, 0.9], [86, 44, 0.7, 0.9], [70, 50, 0.4, 0.4], [70, 50, 0.5, 0]],
	"baby-ui": [[62, 40, 0.9, 0.8], [80, 64, 0.9, 0.8], [70, 52, 1.3, 0.3], [70, 52, 0.5, 0]],
	airlock: [[70, 50, 0.6, 0.9], [70, 50, 1.1, 0.4], [70, 50, 0.3, 0.6], [70, 50, 0.8, 1]]
};

let active = $state<ProductSlug | null>(null);
const current = $derived(active ?? products[0]?.slug ?? "recast");
const pools = $derived(compositions[current] ?? compositions.recast!);

let region: HTMLElement | null = $state(null);

$effect(() => {
	if (!region) return;
	const io = new IntersectionObserver(
		(entries) => {
			for (const e of entries) {
				if (e.isIntersecting) active = (e.target as HTMLElement).dataset.slug as ProductSlug;
			}
		},
		{ rootMargin: "-45% 0px -45% 0px" }
	);
	for (const s of region.querySelectorAll<HTMLElement>("[data-slug]")) io.observe(s);
	return () => io.disconnect();
});
</script>

<div bind:this={region} id="products" class="relative isolate">
	<div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
		<div class="sticky top-0 h-svh overflow-clip">
			{#each pools as [x, y, s, o], i (i)}
				<div
					class={cn("pool", i === 3 && "pool-violet")}
					style="--x:{x}vw;--y:{y}vh;--s:{s};--o:{o}"
				></div>
			{/each}
			<Grain strength={0.5} />
		</div>
	</div>

	<div class="pointer-events-none absolute inset-0 z-10 max-[1359px]:hidden">
		<div class="sticky top-0 flex h-svh items-center">
			<nav aria-label="Products" class="pointer-events-auto pl-6">
				<ul class="flex flex-col">
					{#each products as p (p.slug)}
						<li>
							<a
								href="#row-{p.slug}"
								aria-current={p.slug === current ? "true" : undefined}
								class={cn(
									"flex h-9 items-center rounded-md text-body-sm transition-colors duration-(--duration-fast) focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
									p.slug === current
										? "text-foreground"
										: "text-muted-foreground hover:text-foreground"
								)}
							>
								{p.name}
							</a>
						</li>
					{/each}
				</ul>
			</nav>
		</div>
	</div>

	{#each products as product (product.slug)}
		<ProjectSection {product} />
	{/each}
</div>

<style>
	.pool {
		position: absolute;
		top: 0;
		left: 0;
		width: 70vmax;
		aspect-ratio: 1;
		border-radius: 9999px;
		background: radial-gradient(
			closest-side in oklch,
			color-mix(in oklch, var(--foreground) 12%, transparent),
			transparent
		);
		opacity: var(--o);
		transform: translate(calc(var(--x) - 50%), calc(var(--y) - 50%)) scale(var(--s));
		transition:
			transform 700ms var(--ease-in-out),
			opacity 700ms var(--ease-in-out);
	}
	.pool-violet {
		background: radial-gradient(
			closest-side in oklch,
			color-mix(in oklch, var(--primary) 22%, transparent),
			transparent
		);
	}
	@media (prefers-reduced-motion: reduce) {
		.pool {
			transition: opacity 200ms var(--ease-out);
		}
	}
</style>
