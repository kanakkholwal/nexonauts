<script lang="ts">
import { appConfig } from "@/project.config";
import { Hero, Projects } from "$lib/components/home";
import { SiteFrame } from "$lib/components/site";
import { FaqList } from "$lib/components/surfaces";
import { shippedProducts } from "$lib/data/products";

// The three facts a first visit needs (free, no account, public source) live here and nowhere
// else, so the page never says them twice.
const faqs = [
	{
		q: "What is Nexonauts?",
		a: "A small lab that makes developer tools. Orbit, Recast, Glyphtex, Docvia, Baby UI and Airlock each have their own site and repository. This site is where they meet."
	},
	{
		q: "Is it free?",
		a: "Free to use today. Some may add a paid tier later, and that will be said on the product itself, in plain words, before anything changes."
	},
	{
		q: "Do I need an account?",
		a: "No. The products open and work without a sign-up. Recast has an optional cloud tier with its own account."
	},
	{
		q: "Can I read the source?",
		a: "Yes. Every product is built in the open: the repositories and the issues are on GitHub, linked from each product above."
	},
	{
		q: "How finished are these?",
		a: "Orbit and Docvia are stable. Recast is stable on Windows and beta elsewhere. Airlock is a Windows pre-release. Glyphtex is the newest and changes most. Specimen is in development."
	}
];

const title = "Developer tools that do their work on your machine";
const description =
	"Merge a PDF, record a demo, compile LaTeX, build your docs. Orbit, Recast, Glyphtex, Docvia, Baby UI and Airlock each run in your browser tab, on your desktop or inside your build. From a small lab called Nexonauts.";
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={appConfig.url} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={appConfig.url} />
	<meta property="og:image" content="{appConfig.url}/logo-square-with-bg.png" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content="{appConfig.url}/logo-square-with-bg.png" />
</svelte:head>

<SiteFrame>
	<div>
		<Hero />

		<Projects products={shippedProducts} />

		<section
			id="faq"
			class="mx-auto grid w-full max-w-page scroll-mt-20 gap-10 px-5 py-24 sm:px-10 md:grid-cols-12 md:gap-x-8 md:py-32 lg:px-14"
			aria-labelledby="faq-title"
		>
			<h2 id="faq-title" class="text-section font-medium text-balance md:col-span-5">Questions</h2>
			<div class="md:col-span-7 md:col-start-6">
				<FaqList items={faqs} />
			</div>
		</section>
	</div>
</SiteFrame>
