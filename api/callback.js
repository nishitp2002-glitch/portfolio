// ════════════════════════════════════════════════════════════════════
//  Step 2 of the CMS login: trade GitHub's code for a token.
//
//  GitHub sends the browser back here with ?code=... This function
//  exchanges that code for an access token using the client secret,
//  then hands the token to the Decap window that opened the popup.
//
//  The handshake is Decap's, not ours: the popup announces itself with
//  "authorizing:github", and replies to the opener's answer with
//  "authorization:github:success:<json>". Decap listens for exactly
//  that string, so the format below is not ours to tidy up.
// ════════════════════════════════════════════════════════════════════

function page(body) {
  return '<!doctype html><html><head><meta charset="utf-8">' +
    '<title>Signing in…</title></head><body>' + body + '</body></html>';
}

function escapeForScript(value) {
  // Keep </script> and friends from breaking out of the script block.
  return JSON.stringify(value)
    .replace(/</g, '\u003c')
    .replace(/>/g, '\u003e')
    .replace(/&/g, '\u0026');
}

function readCookie(header, name) {
  if (!header) return null;
  const parts = header.split(';');
  for (let i = 0; i < parts.length; i++) {
    const pair = parts[i].trim();
    if (pair.indexOf(name + '=') === 0) return pair.slice(name.length + 1);
  }
  return null;
}

function fail(res, message) {
  res.status(400).setHeader('Content-Type', 'text/html; charset=utf-8');
  res.end(page('<p>Sign-in failed: ' + message + '</p>'));
}

module.exports = async function handler(req, res) {
  const clientId = process.env.GITHUB_CLIENT_ID;
  const clientSecret = process.env.GITHUB_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    res.status(500).setHeader('Content-Type', 'text/plain; charset=utf-8');
    return res.end(
      'GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET must both be set on\n' +
      'this deployment. Add them in Vercel -> Settings -> Environment\n' +
      'Variables, then redeploy.\n'
    );
  }

  const code = req.query && req.query.code;
  const state = req.query && req.query.state;
  const expected = readCookie(req.headers.cookie, 'decap_oauth_state');

  if (!code) return fail(res, 'GitHub sent no code.');
  if (!expected || !state || state !== expected) {
    return fail(res, 'state did not match. Start the login again from /admin/.');
  }

  // Burn the state cookie whatever happens next.
  res.setHeader(
    'Set-Cookie',
    'decap_oauth_state=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0'
  );

  let token;
  try {
    const r = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code: code
      })
    });
    const data = await r.json();
    if (data.error) {
      return fail(res, String(data.error_description || data.error));
    }
    token = data.access_token;
  } catch (err) {
    return fail(res, 'could not reach GitHub to exchange the code.');
  }

  if (!token) return fail(res, 'GitHub returned no access token.');

  const payload = escapeForScript(
    JSON.stringify({ token: token, provider: 'github' })
  );

  res.status(200).setHeader('Content-Type', 'text/html; charset=utf-8');
  res.end(page(
    '<p>Signed in. You can close this window.</p>' +
    '<script>(function () {\n' +
    '  var payload = ' + payload + ';\n' +
    '  function send(e) {\n' +
    '    window.opener.postMessage("authorization:github:success:" + payload, e.origin);\n' +
    '    window.removeEventListener("message", send, false);\n' +
    '  }\n' +
    '  if (!window.opener) { document.body.innerHTML = "<p>Open /admin/ and sign in from there.</p>"; return; }\n' +
    '  window.addEventListener("message", send, false);\n' +
    '  window.opener.postMessage("authorizing:github", "*");\n' +
    '}());</script>'
  ));
};
