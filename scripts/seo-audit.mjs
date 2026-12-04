// Validate production and preview artifacts. Never deploys or changes remote settings.
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const cwd = fileURLToPath(new URL("../", import.meta.url));
function run(script, env) {
  return new Promise((resolve, reject) => {
    const child = spawn("npm", ["run", script], { cwd, stdio: "inherit", env: { ...process.env, ...env } });
    child.on("error", reject);
    child.on("exit", code => code === 0 ? resolve() : reject(new Error(`${script} failed (${code})`)));
  });
}
const production = { NODE_ENV: "production", NEXT_PUBLIC_DEPLOYMENT_ENV: "production", CF_PAGES: "1", CF_PAGES_BRANCH: "prod", NEXT_PUBLIC_PRODUCTION_BRANCH: "prod", SEO_EXPECT_INDEXABLE: "true" };
const preview = { ...production, NEXT_PUBLIC_DEPLOYMENT_ENV: "preview", CF_PAGES_BRANCH: "dev", SEO_EXPECT_INDEXABLE: "false" };
await run("build", production);
await run("check:static", production);
await run("check:seo", production);
try {
  await run("build", preview);
  await run("check:seo", preview);
} finally {
  // Leave a production-mode artifact for local QA, even after a preview assertion fails.
  // These are local build inputs, not an authorization to deploy dev as production.
  await run("build", production);
}
await run("check:static", production);
await run("check:seo", production);
console.log("SEO audit passed: production indexable, preview noindex, final local out/ restored to production-mode.");
