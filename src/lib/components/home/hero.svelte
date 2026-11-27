<script lang="ts">
import { Button } from "$lib/components/ui/button";
import { Grain } from "$lib/components/ui/grain";
import { HeroDemo } from "./stage";
</script>

<section class="relative isolate overflow-clip bg-background pt-32 md:pt-40">
	<Grain glow strength={0.55} class="mask-b-from-60%" />
	<div class="relative mx-auto w-full max-w-page px-5 sm:px-10 lg:px-14">
		<h1
			class="enter max-w-[18ch] text-heading-lg font-medium text-balance md:text-display lg:text-[4.5rem] lg:leading-[1.02] lg:tracking-[-0.035em]"
		>
			Developer tools that do their work
			<span class="text-muted-foreground">on your machine.</span>
		</h1>
		<div class="enter mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
			<p class="max-w-[44ch] text-body-lg text-pretty text-muted-foreground">
				Merge a PDF, record a demo, compile LaTeX, build your docs. Each one runs where you
				already work.
			</p>
			<div class="flex items-center gap-3">
				<Button href="#products" size="xl">See the products</Button>
				<Button href="https://github.com/kanakkholwal" variant="outline" size="xl">GitHub</Button>
			</div>
		</div>
	</div>

	<div class="enter relative mx-auto mt-14 w-full max-w-[1280px] px-2 md:mt-20 md:px-8">
		<HeroDemo />
	</div>
</section>

<style>
	/* Entrance without a hidden resting state: with no JS the hero simply sits. */
	@media (prefers-reduced-motion: no-preference) {
		.enter {
			transition:
				opacity var(--duration-slow) var(--ease-out),
				transform var(--duration-slow) var(--ease-out);
		}
		.enter:nth-child(2) {
			transition-delay: 60ms;
		}
		.enter:nth-child(3) {
			transition-delay: 120ms;
		}
		@starting-style {
			.enter {
				opacity: 0;
				transform: translateY(12px);
			}
		}
	}
</style>
