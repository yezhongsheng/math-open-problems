#!/usr/bin/env node
/* Offline verification of a contribution certificate.
 *
 *   node tools/verify-cert.mjs certificates/<id>-<handle>.json
 *
 * Checks an Ed25519 signature over the canonical JSON object produced by
 * tools/certify.py. The signed object only attests to a public contribution
 * record; it does not certify mathematical correctness or priority.
 */
import fs from 'node:fs';
import crypto from 'node:crypto';

const file = process.argv[2];
if (!file) {
  console.error('usage: node tools/verify-cert.mjs <certificate.json>');
  process.exit(2);
}

/* Match Python's json.dumps(sort_keys=True, separators=(",", ":"), ensure_ascii=False). */
function canon(v) {
  if (v === null || typeof v !== 'object') return JSON.stringify(v);
  if (Array.isArray(v)) return '[' + v.map(canon).join(',') + ']';
  return '{' + Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + canon(v[k])).join(',') + '}';
}

function b64u(s) {
  return Buffer.from(s.replace(/-/g, '+').replace(/_/g, '/'), 'base64');
}

const root = new URL('../', import.meta.url);
const cert = JSON.parse(fs.readFileSync(file, 'utf8'));
const pubPath = new URL('public/certificate-key.json', root);
if (!fs.existsSync(pubPath)) {
  console.error('No public key has been published (public/certificate-key.json missing).');
  console.error('Therefore no certificate is currently valid.');
  process.exit(1);
}
const pub = JSON.parse(fs.readFileSync(pubPath, 'utf8'));
if (pub.alg !== 'Ed25519') {
  console.error('Unsupported key algorithm:', pub.alg);
  process.exit(1);
}

const raw = b64u(pub.public_key_b64url);
if (raw.length !== 32) {
  console.error('Bad public key length:', raw.length);
  process.exit(1);
}
/* RFC 8410 SubjectPublicKeyInfo prefix for Ed25519. */
const spki = Buffer.concat([Buffer.from('302a300506032b6570032100', 'hex'), raw]);
const key = crypto.createPublicKey({ key: spki, format: 'der', type: 'spki' });

const { signature_b64url, warning, ...payload } = cert;
const body = Buffer.from(canon(payload), 'utf8');
const sig = b64u(signature_b64url || '');
let ok = false;
try { ok = crypto.verify(null, body, key, sig); } catch { ok = false; }

const c = cert.certificate || {};
if (!ok) {
  console.error(`INVALID signature — do not trust this certificate (${c.problem || '?'} / ${c.handle || '?'})`);
  process.exit(1);
}
console.log(`VALID signature: ${c.problem} / ${c.handle} / ${c.kind} / ${c.date}`);
console.log('Scope: public contribution record only. Not a correctness or priority claim.');
if (c.pr) console.log('Record: ' + c.pr);
