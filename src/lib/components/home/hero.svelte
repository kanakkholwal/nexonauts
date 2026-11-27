<script lang="ts">
import IconChevronRight from "@tabler/icons-svelte/icons/chevron-right";
import { InkBloom } from "$lib/components/backgrounds/ink-bloom";
import { AnimatedGradientText } from "$lib/components/text/animated-gradient-text";
import { DiaText } from "$lib/components/text/dia-text";
import { RevealText } from "$lib/components/text/reveal-text";
import { Button } from "$lib/components/ui/button";
</script>

<!-- Decision (product): the hero speaks for the umbrella, so no single product is shown here. -->
<section class="relative isolate flex min-h-svh items-center overflow-clip bg-background">
	<div class="bloom pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
		<InkBloom tone="chart" speed="slow" intensity={0.55} grain={0.3} />
	</div>

	<!-- Optical centre sits a little above the geometric one. -->
	<div
		class="mx-auto flex w-full max-w-page -translate-y-[4%] flex-col items-center px-5 pt-24 text-center sm:px-10 lg:px-14"
	>
		<h1 class="max-w-[14ch] text-hero font-medium text-balance">
			<RevealText text="Good tools shouldn’t" mask staggerMs={80} />
			<!-- The Dia sweep is the one-time entrance; the looping gradient takes over once it ends. -->
			<span class="grid">
				<span class="col-start-1 row-start-1 handoff-out">
					<DiaText
						text="need your data"
						textColor="var(--muted-foreground)"
						delayMs={700}
						durationMs={1500}
					/>
				</span>
				<span class="col-start-1 row-start-1 handoff-in" aria-hidden="true">
					<AnimatedGradientText tone="muted" durationSeconds={4}>need your data</AnimatedGradientText>
				</span>
			</span>
		</h1>
		<RevealText
			as="p"
			text="Developer tools that run on your machine. Free, open source, no account."
			delayMs={900}
			staggerMs={30}
			class="mt-6 max-w-[40ch] text-body-lg text-pretty text-muted-foreground"
		/>
		<div class="enter mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
			<Button href="#products" size="xl">Explore the tools</Button>
			<a
				href="https://github.com/kanakkholwal"
				class="inline-flex h-12 items-center gap-1 rounded-lg text-body-sm font-medium decoration-[0.08em] underline-offset-[0.15em] hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
			>
				GitHub
				<IconChevronRight class="size-4" aria-hidden="true" />
			</a>
		</div>
	</div>
</section>

<style>
	/* The bloom fades into the page below, so the hero has no hard bottom edge. */
	.bloom {
		mask-image: linear-gradient(to bottom, #000 55%, transparent);
	}
	/* Entrance ends at 700ms delay + 1500ms sweep; the loop fades in just after. */
	.handoff-in {
		opacity: 0;
	}
	@media (prefers-reduced-motion: no-preference) {
		.handoff-in {
			animation: handoff-in var(--duration-slow) var(--ease-out) 2300ms forwards;
		}
		.handoff-out {
			animation: handoff-out var(--duration-slow) var(--ease-out) 2300ms forwards;
		}
		@keyframes handoff-in {
			to {
				opacity: 1;
			}
		}
		@keyframes handoff-out {
			to {
				opacity: 0;
			}
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.handoff-in {
			opacity: 1;
		}
		.handoff-out {
			opacity: 0;
		}
	}
	/* Visible with no JS; the actions arrive after the words have. */
	@media (prefers-reduced-motion: no-preference) {
		.enter {
			transition:
				opacity var(--duration-slow) var(--ease-out),
				transform var(--duration-slow) var(--ease-out);
			transition-delay: 1400ms;
		}
		@starting-style {
			.enter {
				opacity: 0;
				transform: translateY(12px);
			}
		}
	}
</style>
