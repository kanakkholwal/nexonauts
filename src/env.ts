import { defineEnvVars } from "@sveltejs/kit/env";
import { z } from "zod";

const required = z.string().min(1);
const optional = z.string().optional();

export const variables = defineEnvVars({
	NODE_ENV: { schema: z.enum(["development", "production", "test"]).default("development") },
	BASE_URL: { schema: z.url().optional() },
	WEBSITE_URL: { schema: z.url().optional() },
	INTEGRATION_GITHUB_ID: { schema: required },
	INTEGRATION_GITHUB_SECRET: { schema: required },
	GOOGLE_ID: { schema: required },
	GOOGLE_SECRET: { schema: required },
	JWT_SECRET: { schema: optional },
	BASE_MAIL_SERVER_URL: { schema: z.url() },
	SERVER_IDENTITY: { schema: optional },
	MONGODB_URI: { schema: required },
	PUBLIC_BASE_URL: { public: true, schema: z.url().optional() }
});
