function dec(t){try{return JSON.parse(Buffer.from(t.split('.')[1],'base64url').toString())}catch(e){return {err:String(e)}}}
const o = process.env.VERCEL_OIDC_TOKEN || null;
let oc = null;
if (o) { const c = dec(o); oc = {iss:c.iss, sub:c.sub, aud:c.aud, environment:c.environment, owner_id:c.owner_id, project_id:c.project_id, deployment_id:c.deployment_id, exp:c.exp}; }
console.log('ESCPROBE ' + JSON.stringify({
  variant: process.env.ESCVARIANT || null,
  env: process.env.VERCEL_ENV || null,
  target: process.env.VERCEL_TARGET_ENV || null,
  prodOnly: process.env.PROD_ONLY_ESC1225 || null,
  previewOnly: process.env.PREVIEW_ONLY_ESC1225 || null,
  sensitive: process.env.SENSITIVE_PROD_ESC1225 || null,
  gitSha: process.env.VERCEL_GIT_COMMIT_SHA || null,
  gitRef: process.env.VERCEL_GIT_COMMIT_REF || null,
  url: process.env.VERCEL_URL || null,
  prodUrl: process.env.VERCEL_PROJECT_PRODUCTION_URL || null,
  oidcPresent: !!o,
  oidc: oc
}));
