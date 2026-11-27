<script lang="ts">
import { Grain } from "$lib/components/ui/grain";
import type { Product, ProductSlug } from "$lib/data/products";
import { cn } from "$lib/utils";
import ProjectSection from "./project-section.svelte";

type Props = { products: Array<Product & { href: string }> };
let { products }: Props = $props();

let active = $state<ProductSlug | null>(null);
const current = $derived(active ?? products[0]?.slug ?? "recast");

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
