import { listDocs } from "$lib/docs/pages";
import { NON_GUIDE_ROOTS } from "$lib/docs/sections";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async () => ({
	pages: await listDocs([], { exclude: NON_GUIDE_ROOTS })
});
