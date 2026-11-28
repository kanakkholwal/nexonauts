import type { ComponentRegistry } from "@docvia/renderer-core";
import Callout from "$lib/components/docs/callout.svelte";
import Card from "$lib/components/docs/card.svelte";
import Cards from "$lib/components/docs/cards.svelte";
import Step from "$lib/components/guides/step.svelte";

const components: Record<string, { component: unknown; hydrate?: boolean }> = {
	step: { component: Step },
	callout: { component: Callout },
	cards: { component: Cards },
	card: { component: Card }
};

export const guideRegistry: ComponentRegistry = {
	resolve(name) {
		return components[name] ?? null;
	}
};
