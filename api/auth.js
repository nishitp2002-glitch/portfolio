// ════════════════════════════════════════════════════════════════════
//  Step 1 of the CMS login: send the browser to GitHub.
//
//  Decap cannot talk to GitHub's OAuth endpoint directly — the token
//  exchange needs a client secret, and a secret in a browser is not a
//  secret. So /admin/ opens this URL in a popup, and this function
//  hands the popup off to GitHub.
//
//  Needs two environment variables, set in the Vercel project:
//    GITHUB_CLIENT_ID      from the GitHub OAuth App
//    GITHUB_CLIENT_SECRET  used by callback.js, not here
// ════════════════════════════════════════════════════════════════════
const crypto = require('crypto');

module.exports = function handler(req, res) {
  const clientId = process.env.GITHUB_CLIENT_ID;

  if (!clientId) {
    res.status(500).setHeader('Content-Type', 'text/plain; charset=utf-8');
    return res.end(
      'GITHUB_CLIENT_ID is not set on this deployment.\n\n' +
      'Add it in Vercel: Project -> Settings -> Environment Variables,\n' +
      'then redeploy. See admin/config.yml for the whole setup.\n'
    );
  }

  // Vercel terminates TLS upstream, so trust the forwarded headers for
  // the public origin rather than req.headers.host alone.
  const proto = req.headers['x-forwarded-proto'] || 'https';
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  const redirectUri = proto + '://' + host + '/api/callback';

  // CSRF guard: a random value echoed back by GitHub and checked in
  // callback.js. Short-lived, HttpOnly, and never seen by page script.
  const state = crypto.randomBytes(16).toString('hex');

  // public_repo is enough to commit to a PUBLIC repo and is the
  // narrower grant. If this repo is ever made private, set
  // OAUTH_SCOPE=repo in Vercel — public_repo cannot write to it then.
  const scope = process.env.OAUTH_SCOPE || 'public_repo';

  const url =
    'https://github.com/login/oauth/authorize' +
    '?client_id=' + encodeURIComponent(clientId) +
    '&redirect_uri=' + encodeURIComponent(redirectUri) +
    '&scope=' + encodeURIComponent(scope) +
    '&state=' + state;

  res.setHeader(
    'Set-Cookie',
    'decap_oauth_state=' + state +
      '; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=600'
  );
  res.writeHead(302, { Location: url });
  res.end();
};
