<script lang="ts">
import LayoutTemplate from "@tabler/icons-svelte/icons/layout";
import MessageCircle from "@tabler/icons-svelte/icons/message-circle";
import Search from "@tabler/icons-svelte/icons/search";
import Share2 from "@tabler/icons-svelte/icons/share-2";
import Tags from "@tabler/icons-svelte/icons/tags";
import { CodeBlock } from "$lib/components/ui/code-block";
import { Field, FieldDescription, FieldLabel } from "$lib/components/ui/field";
import { Input } from "$lib/components/ui/input";
import * as Tabs from "$lib/components/ui/tabs";
import { Textarea } from "$lib/components/ui/textarea";
import type { IconComponent } from "$lib/icon";
import ToolShell from "./tool-shell.svelte";

const TITLE = "Meta Tag Generator Tool";
const DESCRIPTION =
	"Meta tags are used by search engines to help index and provide relevant search results.";
const IMAGE = "https://kkupgrader.github.io/tools/meta-tag-generator/meta-tag-generator.svg";

const defaults = () => ({
	google: { title: TITLE, description: DESCRIPTION, image: IMAGE },
	og: {
		title: TITLE,
		description: DESCRIPTION,
		image: IMAGE,
		url: "https://nexonauts.com/",
		siteName: "Nexonauts",
		locale: "en_US"
	},
	twitter: { title: TITLE, description: DESCRIPTION, image: IMAGE }
});

type Group = "google" | "og" | "twitter";
type FieldDef = { key: string; label: string; multiline?: boolean; max?: number };

const tabs: {
	id: Group;
	label: string;
	heading: string;
	icon: IconComponent;
	fields: FieldDef[];
}[] = [
	{
		id: "google",
		label: "Google / SEO",
		heading: "Search Engine Optimization",
		icon: Search,
		fields: [
			{ key: "title", label: "Page title", max: 60 },
			{ key: "description", label: "Meta description", multiline: true, max: 160 },
			{ key: "image", label: "Site image URL" }
		]
	},
	{
		id: "og",
		label: "Social (OG)",
		heading: "Open Graph",
		icon: Share2,
		fields: [
			{ key: "title", label: "OG title" },
			{ key: "description", label: "OG description", multiline: true },
			{ key: "siteName", label: "Site name" },
			{ key: "locale", label: "Locale" },
			{ key: "url", label: "Canonical URL" },
			{ key: "image", label: "OG image URL" }
		]
	},
	{
		id: "twitter",
		label: "Twitter",
		heading: "Twitter Card",
		icon: MessageCircle,
		fields: [
			{ key: "title", label: "Twitter title" },
			{ key: "description", label: "Twitter description", multiline: true },
			{ key: "image", label: "Twitter image URL" }
		]
	}
];

let activeTab = $state<Group>("google");
let data = $state(defaults());
const { google, og, twitter } = $derived(data);

const code = $derived(`<meta charset="utf-8" />
<title>${google.title}</title>
<meta name="description" content="${google.description}" />
<meta name="image" content="${google.image}" />

<meta itemprop="name" content="${google.title}" />
<meta itemprop="description" content="${google.description}" />
<meta itemprop="image" content="${google.image}" />

<meta property="og:title" content="${og.title}" />
<meta property="og:description" content="${og.description}" />
<meta property="og:image" content="${og.image}" />
<meta property="og:url" content="${og.url}" />
<meta property="og:site_name" content="${og.siteName}" />
<meta property="og:locale" content="${og.locale}" />
<meta property="og:type" content="website" />

<meta property="twitter:card" content="summary_large_image" />
<meta property="twitter:title" content="${twitter.title}" />
<meta property="twitter:description" content="${twitter.description}" />
<meta property="twitter:image:src" content="${twitter.image}" />`);
</script>

<ToolShell
	title="Meta Tag Generator"
	description="Generate Google, Open Graph, and Twitter metadata from a single browser-side form."
	icon={Tags}
	category="SEO"
	tags={["seo", "meta", "open-graph", "twitter-card"]}
	clearLabel="Reset defaults"
	canClear={true}
	onClear={() => (data = defaults())}
>
	<div class="grid gap-8 lg:grid-cols-12">
		<div class="lg:col-span-7">
			<Tabs.Root bind:value={activeTab} class="w-full">
				<Tabs.List class="mb-4 overflow-x-auto">
					{#each tabs as tab (tab.id)}
						<Tabs.Trigger value={tab.id}>
							<tab.icon class="mr-2 size-4" />
							{tab.label}
						</Tabs.Trigger>
					{/each}
				</Tabs.List>

				<div class="bg-card rounded-xl border border-border p-6">
					{#each tabs as tab (tab.id)}
						<Tabs.Content value={tab.id} class="space-y-4">
							<h3 class="flex items-center gap-2 border-b border-border pb-2 font-semibold">
								<LayoutTemplate class="text-primary size-4" />
								{tab.heading}
							</h3>
							{#each tab.fields as f (f.key)}
								{@const id = `${tab.id}-${f.key}`}
								{@const record = data[tab.id] as Record<string, string>}
								<Field>
									<FieldLabel for={id}>{f.label}</FieldLabel>
									{#if f.multiline}
										<Textarea {id} bind:value={record[f.key]} rows={3} />
									{:else}
										<Input {id} bind:value={record[f.key]} />
									{/if}
									{#if f.max}
										<FieldDescription>{record[f.key].length} / {f.max}</FieldDescription>
									{/if}
								</Field>
							{/each}
						</Tabs.Content>
					{/each}
				</div>
			</Tabs.Root>
		</div>

		<div class="space-y-6 lg:col-span-5">
			<div class="space-y-2">
				<h2 class="text-body-sm font-semibold tracking-wider text-muted-foreground uppercase">Live preview</h2>
				<div class="bg-card rounded-xl border border-border p-4">
					{#if activeTab === "google"}
						<div class="bg-background rounded-lg border border-border p-4">
							<div class="text-xl font-medium text-foreground">{google.title}</div>
							<div class="mt-1 text-body-sm text-muted-foreground">{og.url}</div>
							<div class="mt-1 text-body-sm leading-relaxed text-muted-foreground">{google.description}</div>
						</div>
					{:else}
						{@const card = activeTab === "og" ? og : twitter}
						<div class="overflow-hidden rounded-lg border border-border">
							<div class="aspect-[1.91/1] bg-muted bg-cover bg-center" style={`background-image:url('${card.image}')`}></div>
							<div class="border-t border-border p-3">
								{#if activeTab === "og"}
									<div class="mb-1 text-xs text-muted-foreground uppercase">{og.siteName}</div>
								{/if}
								<div class="font-semibold">{card.title}</div>
								<div class="text-xs text-muted-foreground">{card.description}</div>
								{#if activeTab === "twitter"}
									<div class="mt-2 text-xs text-muted-foreground">{og.url}</div>
								{/if}
							</div>
						</div>
					{/if}
				</div>
			</div>

			<div class="space-y-2">
				<h2 class="text-body-sm font-semibold tracking-wider text-muted-foreground uppercase">Generated HTML</h2>
				<CodeBlock {code} language="html" filename="head.html" maxHeight="20rem" />
			</div>
		</div>
	</div>
</ToolShell>
