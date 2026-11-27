<script lang="ts">
import IconChevronRight from "@tabler/icons-svelte/icons/chevron-right";
import { RevealText } from "$lib/components/text/reveal-text";
import { Button } from "$lib/components/ui/button";
import type { Product } from "$lib/data/products";
import {
	AirlockDemo,
	BabyDemo,
	DocviaDemo,
	GlyphtexDemo,
	OrbitDemo,
	RecastDemo
} from "./stage";

type Props = { product: Product & { href: string } };
let { product }: Props = $props();

const demos = {
	airlock: AirlockDemo,
	"baby-ui": BabyDemo,
	recast: RecastDemo,
	orbit: OrbitDemo,
	glyphtex: GlyphtexDemo,
	docvia: DocviaDemo
};
const Demo = $derived(demos[product.slug as keyof typeof demos]);
</script>

<section
	id="row-{product.slug}"
	data-slug={product.slug}
	aria-labelledby="row-{product.slug}-title"
	class="project flex min-h-svh items-center py-16"
>
	<div
		class="mx-auto grid w-full max-w-page items-center gap-12 px-5 sm:px-10 md:grid-cols-12 md:gap-x-8 lg:px-14"
	>
		<div class="min-w-0 md:col-span-5">
			<h2
				id="row-{product.slug}-title"
				class="text-section font-medium text-balance"
				style:view-transition-name="product-{product.slug}"
			>
				<RevealText
					text={product.name}
					trigger="view"
					mask
					staggerMs={70}
					class="block text-foreground"
				/>
				<span class="rise block text-muted-foreground">{product.category} {product.qualifier}</span>
			</h2>
			<p class="rise mt-4 max-w-[46ch] text-body-lg text-pretty text-muted-foreground">
				{product.line}
			</p>
			<div class="rise mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
				<Button href={product.href} target="_blank" rel="noopener noreferrer" size="xl">
					{product.actionLabel ?? `Open ${product.name}`}
				</Button>
				{#if product.repo}
					<a
						href={product.repo}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex h-12 items-center gap-1 rounded-lg text-body-sm font-medium decoration-[0.08em] underline-offset-[0.15em] hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
					>
						Repository
						<IconChevronRight class="size-4" aria-hidden="true" />
					</a>
				{/if}
			</div>
		</div>

		<div class="min-w-0 md:col-span-7 md:col-start-6" aria-hidden="true" inert>
			<Demo plain />
		</div>
	</div>
</section>

<style>
	.project {
		content-visibility: auto;
		contain-intrinsic-size: auto 100svh;
	}
	/* Visible by default; the rise exists only where scroll timelines do. */
	@supports (animation-timeline: view()) {
		@media (prefers-reduced-motion: no-preference) {
			.rise {
				animation: rise linear both;
				animation-timeline: view();
				animation-range: entry 10% entry 45%;
			}
			.rise:nth-child(2) {
				animation-range: entry 14% entry 49%;
			}
			.rise:nth-child(3) {
				animation-range: entry 18% entry 53%;
			}
			@keyframes rise {
				from {
					opacity: 0;
					transform: translateY(16px);
				}
			}
		}
	}
</style>
