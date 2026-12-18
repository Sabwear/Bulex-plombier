#!/usr/bin/env node
/**
 * Auto-submit the canonical sitemap to Google Search Console and validate updated URLs
 * via the GSC URL Inspection API (searchconsole/v1/urlInspection/index:inspect).
 *
 * Note: Google Search Console does not provide a public REST API to click the UI "Validate Fix"
 * button; this script automates sitemap submission + live URL Inspection error validation.
 *
 * One-time setup:
 * 1. Enable "Google Search Console API" in Google Cloud and download a Service Account JSON key.
 * 2. Add the service account email as a Full User in Google Search Console for this property.
 * 3. Run:
 *    GOOGLE_APPLICATION_CREDENTIALS=/path/to/gsc-key.json BULEX_SITE_URL=https://bulex-loodgieter.com node scripts/submit-sitemap.mjs [--inspect / /faq /loodgieter/brussel ...]
 */
import crypto from 'node:crypto';
import fs from 'node:fs';

const SITE_URL = (process.env.BULEX_SITE_URL || 'https://bulex-loodgieter.com').replace(/\/+$/, '');
const PROPERTY_URL = process.env.GSC_PROPERTY_URL || `${SITE_URL}/`;
const SITEMAP_URL = process.env.SITEMAP_URL || `${SITE_URL}/sitemap.xml`;
const CRED_PATH = process.env.GOOGLE_APPLICATION_CREDENTIALS;

if (!CRED_PATH || !fs.existsSync(CRED_PATH)) {
  console.error('Missing GOOGLE_APPLICATION_CREDENTIALS pointing to a valid Google Service Account JSON key.');
  console.error(`Target property: ${PROPERTY_URL}`);
  console.error(`Target sitemap:  ${SITEMAP_URL}`);
  process.exit(1);
}

const creds = JSON.parse(fs.readFileSync(CRED_PATH, 'utf8'));
const base64url = (input) => Buffer.from(input).toString('base64url');

async function getAccessToken() {
  const now = Math.floor(Date.now() / 1000);
  const header = base64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = base64url(
    JSON.stringify({
      iss: creds.client_email,
      scope: 'https://www.googleapis.com/auth/webmasters',
      aud: creds.token_uri || 'https://oauth2.googleapis.com/token',
      exp: now + 3600,
      iat: now,
    }),
  );
  const signature = crypto
    .createSign('RSA-SHA256')
    .update(`${header}.${claim}`)
    .sign(creds.private_key, 'base64url');

  const res = await fetch(creds.token_uri || 'https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${header}.${claim}.${signature}`,
    }),
  });
  const data = await res.json();
  if (!res.ok || !data.access_token) {
    throw new Error(`OAuth token error (${res.status}): ${JSON.stringify(data)}`);
  }
  return data.access_token;
}

async function submitSitemap(token) {
  const endpoint = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(PROPERTY_URL)}/sitemaps/${encodeURIComponent(SITEMAP_URL)}`;
  const res = await fetch(endpoint, { method: 'PUT', headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) throw new Error(`GSC sitemap submit failed (${res.status}): ${await res.text()}`);
  console.log(`Submitted sitemap: ${SITEMAP_URL} (property: ${PROPERTY_URL})`);
}

async function inspectUrl(token, targetUrl) {
  const res = await fetch('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ inspectionUrl: targetUrl, siteUrl: PROPERTY_URL }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(`URL Inspection failed for ${targetUrl} (${res.status}): ${JSON.stringify(data)}`);
  const idx = data.inspectionResult?.indexStatusResult || {};
  const rich = data.inspectionResult?.richResultsResult?.verdict || 'N/A';
  return {
    url: targetUrl,
    verdict: idx.verdict || 'UNKNOWN',
    coverageState: idx.coverageState || 'UNKNOWN',
    robotsTxtState: idx.robotsTxtState || 'UNKNOWN',
    indexingState: idx.indexingState || 'UNKNOWN',
    pageFetchState: idx.pageFetchState || 'UNKNOWN',
    googleCanonical: idx.googleCanonical || '',
    userCanonical: idx.userCanonical || '',
    richResultsVerdict: rich,
  };
}

async function main() {
  const token = await getAccessToken();
  await submitSitemap(token);
  const idxFlag = process.argv.indexOf('--inspect');
  const rawTargets = idxFlag >= 0 ? process.argv.slice(idxFlag + 1) : ['/', '/faq', '/loodgieter/brussel', '/fr/plombier/brussel', '/oplossingen/boilers'];
  const urls = rawTargets.slice(0, 25).map((u) => (u.startsWith('http') ? u : `${SITE_URL}${u.startsWith('/') ? u : `/${u}`}`));
  console.log(`\nRunning GSC URL Inspection validation on ${urls.length} URLs...`);
  for (const url of urls) {
    try {
      const r = await inspectUrl(token, url);
      console.log(`- [${r.verdict}] ${r.url} | coverage="${r.coverageState}" | fetch=${r.pageFetchState} | rich=${r.richResultsVerdict}`);
    } catch (err) {
      console.error(`- [ERROR] ${url}: ${err.message}`);
    }
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
