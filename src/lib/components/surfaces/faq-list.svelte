<script lang="ts">
import * as Accordion from "$lib/components/ui/accordion";

// One open at a time, first open on load. Borderless rows split by hairlines; the accordion's
// own chevron is the only affordance.
let { items }: { items: Array<{ q: string; a: string }> } = $props();
</script>

<Accordion.Root type="single" value={items[0]?.q} class="rounded-none border-0">
	{#each items as item (item.q)}
		<Accordion.Item value={item.q}>
			<Accordion.Trigger
				class="min-h-11 px-0 py-5 text-body font-medium hover:bg-transparent hover:text-foreground"
			>
				{item.q}
			</Accordion.Trigger>
			<Accordion.Content class="max-w-[60ch] px-0 pb-6 text-body text-pretty">
				{item.a}
			</Accordion.Content>
		</Accordion.Item>
	{/each}
</Accordion.Root>
