<script lang="ts">
import ArrowRight from "@tabler/icons-svelte/icons/arrow-right";
import IconHammer from "@tabler/icons-svelte/icons/hammer";
import { appConfig } from "@/project.config";
import { hasRuntimeDevTool, runtimeDevToolComponents } from "$lib/components/dev-tools/runtime";
import { Container, Section, SectionLabel } from "$lib/components/surfaces";
import { Badge } from "$lib/components/ui/badge";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator
} from "$lib/components/ui/breadcrumb";
import { Button } from "$lib/components/ui/button";
import {
	Empty,
	EmptyContent,
	EmptyDescription,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle
} from "$lib/components/ui/empty";
import { categoryIcon } from "../icons";
import ToolAbout from "../tool-about.svelte";
import { toolContent } from "../tool-content";
import ToolTile from "../tool-tile.svelte";
import { devTools } from "../tools";

let { data } = $props();

const ToolComponent = $derived(
	hasRuntimeDevTool(data.tool.slug) ? runtimeDevToolComponents[data.tool.slug] : null
);

// Same category first, then anything else, capped at three.
const related = $derived(
	[
		...devTools.filter((t) => t.slug !== data.tool.slug && t.category === data.tool.category),
		...devTools.filter((t) => t.slug !== data.tool.slug && t.category !== data.tool.category)
	].slice(0, 3)
);

const content = $derived(toolContent[data.tool.slug]);
const canonical = $derived(`${appConfig.url}/dev-tools/${data.tool.slug}`);
</script>

<svelte:head>
	<title>{data.tool.title} · Dev tools · Nexonauts</title>
	<meta name="description" content={data.tool.description} />
	<link rel="canonical" href={canonical} />
	<meta property="og:title" content="{data.tool.title} · Nexonauts" />
	<meta property="og:description" content={data.tool.description} />
	<meta property="og:url" content={canonical} />
</svelte:head>

{#if ToolComponent}
	<ToolComponent />
	{#if content}<ToolAbout {content} />{/if}
{:else}
	{@const Icon = categoryIcon(data.tool.category)}
	<div class="border-b border-border">
		<Container class="pt-28 pb-10 md:pt-32 md:pb-12">
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem><BreadcrumbLink href="/dev-tools">Dev tools</BreadcrumbLink></BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem><BreadcrumbPage>{data.tool.title}</BreadcrumbPage></BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

			<div class="mt-6 max-w-xl">
				<Badge variant="outline" class="gap-1.5"><Icon class="size-3.5" />{data.tool.category}</Badge>
				<h1 class="mt-4 text-balance text-heading text-foreground md:text-heading-lg">
					{data.tool.title}
				</h1>
				<p class="mt-3 text-pretty text-body-lg text-muted-foreground">{data.tool.description}</p>
			</div>
		</Container>
	</div>

	<Container class="py-16 md:py-20">
		<Empty variant="outline">
			<EmptyHeader>
				<EmptyMedia variant="icon"><IconHammer aria-hidden="true" /></EmptyMedia>
				<EmptyTitle>This one is not built yet</EmptyTitle>
				<EmptyDescription>
					The catalogue entry is live, the browser implementation is not. Each tool runs entirely on
					your machine, so each needs its own rewrite.
				</EmptyDescription>
			</EmptyHeader>
			<EmptyContent>
				<Button href="/dev-tools" variant="outline" size="sm">Back to all tools</Button>
			</EmptyContent>
		</Empty>
	</Container>
{/if}

<!-- Related. Same hairline grid as the index, so a tool page ends in the
     catalogue rather than a dead end. -->
{#if related.length}
	<Section spacing="none" class="mx-auto max-w-6xl border-t border-border">
		<Container class="pt-12 pb-4">
			<SectionLabel label="More tools" />
		</Container>

		<Container>
			<ul class="grid grid-cols-1 gap-px border-y border-border bg-border sm:grid-cols-3">
				{#each related as tool (tool.slug)}
					<ToolTile {tool} />
				{/each}
			</ul>
		</Container>

		<Container class="py-10">
			<a
				href="/dev-tools"
				class="inline-flex items-center gap-1.5 text-body-sm font-medium text-primary underline-offset-4 transition-colors duration-200 hover:underline"
			>
				Browse all {devTools.length} tools
				<ArrowRight class="size-3.5" />
			</a>
		</Container>
	</Section>
{/if}
