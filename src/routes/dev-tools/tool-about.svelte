<script lang="ts">
import { Container, FaqList, SectionLabel } from "$lib/components/site";
import type { ToolContent } from "./tool-content";

let { content }: { content: ToolContent } = $props();

const faqJsonLd = $derived(
	JSON.stringify({
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: content.faq.map((f) => ({
			"@type": "Question",
			name: f.q,
			acceptedAnswer: { "@type": "Answer", text: f.a }
		}))
	}).replaceAll("<", "\\u003c")
);
</script>

<svelte:head>
	{@html `<script type="application/ld+json">${faqJsonLd}</script>`}
</svelte:head>

<section class="border-t border-border">
	<Container class="grid gap-12 py-16 md:py-20 lg:grid-cols-2">
		<div>
			<SectionLabel label="About this tool" />
			<p class="mt-4 max-w-[56ch] text-body-lg text-pretty text-muted-foreground">{content.about}</p>
			<ol class="mt-8 space-y-3 text-body-sm text-foreground">
				{#each content.steps as step, i (step)}
					<li class="flex gap-3">
						<span class="font-mono text-caption tabular-nums text-muted-foreground">
							{String(i + 1).padStart(2, "0")}
						</span>
						{step}
					</li>
				{/each}
			</ol>
		</div>
		<div>
			<SectionLabel label="Questions" />
			<div class="mt-2"><FaqList items={content.faq} /></div>
		</div>
	</Container>
</section>
