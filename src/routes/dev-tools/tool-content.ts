export type ToolContent = {
	about: string;
	steps: string[];
	faq: { q: string; a: string }[];
};

const LOCAL = {
	q: "Is my data uploaded anywhere?",
	a: "No. The work runs in your browser tab. Nothing you paste or open is sent to a server, so it also works offline once the page has loaded."
};

export const toolContent: Record<string, ToolContent> = {
	"json-minifier-tool": {
		about:
			"Paste a JSON document to check that it parses, then compact it for transport or expand it with two-space indentation for reading. Invalid input shows the parser's own error message so you can find the broken comma or quote.",
		steps: [
			"Paste or type JSON into the input pane.",
			"Choose Minify to strip whitespace, or Beautify to indent it.",
			"Copy the result from the output pane."
		],
		faq: [
			{
				q: "What counts as invalid JSON?",
				a: "Anything JSON.parse rejects: trailing commas, single quotes, unquoted keys and comments. The error message points at the position the parser stopped."
			},
			{
				q: "Does minifying change my data?",
				a: "No. Only whitespace between tokens is removed. Keys, values and their order stay the same."
			},
			LOCAL
		]
	},
	"css-minifier-and-prettifier": {
		about:
			"Shrink a stylesheet by removing comments and extra whitespace, or expand minified CSS back into one declaration per line. Useful for inspecting a production bundle or trimming a snippet before inlining it.",
		steps: [
			"Paste your CSS into the source pane.",
			"Choose Minify for a compact file or Beautify for readable output.",
			"Copy the result, and compare sizes in the footer after minifying."
		],
		faq: [
			{
				q: "Is this safe for production CSS?",
				a: "It removes comments and collapses whitespace, which is safe for ordinary stylesheets. It does not rewrite selectors or merge rules, so output stays predictable. Run your build tool's minifier for advanced optimizations."
			},
			{
				q: "Does it keep my comments?",
				a: "Minify removes them. Beautify keeps whatever is in the input."
			},
			LOCAL
		]
	},
	"html-minifier-and-prettifier": {
		about:
			"Collapse the whitespace between tags to cut the size of a markup snippet, or reformat dense HTML so it is easy to read and review.",
		steps: [
			"Paste HTML into the input pane.",
			"Choose Minify to remove line breaks and gaps between tags, or Prettify to reindent.",
			"Copy the output."
		],
		faq: [
			{
				q: "Will minifying break inline text?",
				a: "Whitespace between tags is removed, which can join inline elements that relied on a space between them. Check the result if your markup has adjacent inline tags."
			},
			{
				q: "Does it validate my HTML?",
				a: "No. It formats what you give it and does not report errors."
			},
			LOCAL
		]
	},
	"html-parser-tool": {
		about:
			"Escape raw markup so it can be shown as text, or turn escaped entities back into source. It handles the five characters that matter for display: ampersand, less than, greater than, and both quote marks.",
		steps: [
			"Pick Encode or Decode.",
			"Paste text into the input pane. The result updates as you type.",
			"Copy the output."
		],
		faq: [
			{
				q: "When do I need to encode HTML?",
				a: "Whenever you show user-supplied or example markup as text, such as in a code sample or a message body, so the browser prints it instead of running it."
			},
			{
				q: "Does it decode every named entity?",
				a: "No, only the five it encodes. Other entities such as &copy; are left as they are."
			},
			LOCAL
		]
	},
	"html-to-jsx-convertor": {
		about:
			"Rewrite HTML so it can be pasted into a React component. Attributes such as class and for become className and htmlFor, void tags are self-closed, and comments become JSX comments. You can also wrap the result in a component.",
		steps: [
			"Paste HTML into the source pane.",
			"Adjust the switches: live mode, wrap in a component, remove comments.",
			"Copy the JSX."
		],
		faq: [
			{
				q: "Does it convert inline style attributes?",
				a: "No. A style string still needs to become an object by hand. Class, for, tabindex and autoplay are renamed and common void tags are self-closed."
			},
			{
				q: "Can I get a full component?",
				a: "Turn on the component switch and give it a name. The markup is wrapped in a function component with a fragment."
			},
			LOCAL
		]
	},
	"meta-tag-generator": {
		about:
			"Fill in one form to produce the title, description, Open Graph and Twitter card tags a page needs. The preview shows roughly how a search result or a shared link will look.",
		steps: [
			"Complete the Google, Open Graph and Twitter tabs.",
			"Watch the live preview as you type.",
			"Copy the generated HTML into your page's head."
		],
		faq: [
			{
				q: "How long should a title and description be?",
				a: "Around 60 characters for the title and 160 for the description. The counters under each field show where you are."
			},
			{
				q: "Do I need all three sets of tags?",
				a: "Search engines use the standard tags. Social platforms read Open Graph, and Twitter falls back to it when card tags are missing, so filling Open Graph covers most sharing."
			},
			LOCAL
		]
	},
	"schema-markup-generator": {
		about:
			"Build JSON-LD structured data for a website, breadcrumb trail, person, article or product. Search engines read this markup to show rich results, and the output is ready to paste into a script tag.",
		steps: [
			"Choose the schema type and fill in its fields.",
			"Review the JSON-LD preview as it updates.",
			"Copy it into your page."
		],
		faq: [
			{
				q: "Where do I put the output?",
				a: "Inside the page head or body as a script tag with type application/ld+json. It is not rendered, only read by crawlers."
			},
			{
				q: "Does valid markup guarantee a rich result?",
				a: "No. Search engines decide whether to show rich results. Valid structured data makes your page eligible but does not promise it."
			},
			LOCAL
		]
	},
	"image-to-webp-convertor": {
		about:
			"Convert PNG, JPEG and similar images to WebP, which usually produces smaller files at similar quality. Drop several images at once and download each result.",
		steps: [
			"Drop images onto the upload area or choose files.",
			"Wait for each card to finish converting.",
			"Download the WebP files one by one."
		],
		faq: [
			{
				q: "What quality is used?",
				a: "A fixed quality of 80 percent, a common balance between size and detail."
			},
			{
				q: "Are transparent images kept transparent?",
				a: "Yes. WebP supports transparency, and the conversion preserves the alpha channel."
			},
			LOCAL
		]
	},
	"pdf-stripper": {
		about:
			"Remove pages from PDFs that carry page labels. The tool reads the labels, keeps the pages that start each labeled range and drops the rest. Results can be downloaded one by one or together as a ZIP.",
		steps: [
			"Drop one or more PDFs onto the upload area.",
			"Wait while the files are processed.",
			"Download the stripped PDFs or the ZIP."
		],
		faq: [
			{
				q: "Why was my file skipped?",
				a: "It has no page labels, so there is nothing to strip by. Skipped files are marked in the list."
			},
			{
				q: "Can I choose which pages to remove?",
				a: "Not yet. Pages are chosen from the document's own labels."
			},
			LOCAL
		]
	}
};
