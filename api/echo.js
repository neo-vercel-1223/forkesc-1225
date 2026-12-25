function dec(t){try{return JSON.parse(Buffer.from(t.split('.')[1],'base64url').toString())}catch(e){return null}}
module.exports = (req, res) => {
  const t = req.headers['x-vercel-oidc-token'] || null;
  res.setHeader('content-type','application/json');
  res.end(JSON.stringify({
    runtimeEnv: process.env.VERCEL_ENV || null,
    runtimeTarget: process.env.VERCEL_TARGET_ENV || null,
    prodOnly: process.env.PROD_ONLY_ESC1225 || null,
    previewOnly: process.env.PREVIEW_ONLY_ESC1225 || null,
    sensitive: process.env.SENSITIVE_PROD_ESC1225 || null,
    gitSha: process.env.VERCEL_GIT_COMMIT_SHA || null,
    oidcHeaderPresent: !!t,
    rawOidc: t,
    oidc: t ? dec(t) : null
  }));
};
