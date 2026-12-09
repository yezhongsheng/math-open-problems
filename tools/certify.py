#!/usr/bin/env python3
"""Issue offline, verifiable contribution certificates.

A certificate here attests ONLY to a public contribution record (a merged PR
or an accepted result issue). It does not attest to mathematical correctness
and does not, on its own, establish priority. Never certify a result that was
not reviewed.

The private key stays on the maintainer's machine. Only the Ed25519 public key
is published at public/certificate-key.json. Verification is offline:

    node tools/verify-cert.mjs certificates/<id>-<handle>.json

Requires openssl 3 (Ed25519). Usage:

    python3 tools/certify.py genkey
    python3 tools/certify.py sign --id riemann --handle alice \
        --kind first-solution --pr https://github.com/.../pull/42 \
        --date 2026-12-09 --review https://github.com/.../issues/17
"""

import argparse
import base64
import json
import os
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PRIVATE = ROOT / "certificate-key-private.pem"
PUBLIC = ROOT / "public" / "certificate-key.json"
CERT_DIR = ROOT / "certificates"


def b64u(raw: bytes) -> str:
    return base64.urlsafe_b64encode(raw).decode("ascii").rstrip("=")


def unb64u(s: str) -> bytes:
    return base64.urlsafe_b64decode(s + "=" * (-len(s) % 4))


def run(args, **kw):
    return subprocess.run(args, check=True, stdout=subprocess.PIPE, **kw).stdout


def genkey(args):
    if PRIVATE.exists() and not args.force:
        sys.exit(f"refusing to overwrite {PRIVATE}; pass --force to replace it")
    PRIVATE.parent.mkdir(parents=True, exist_ok=True)
    run(["openssl", "genpkey", "-algorithm", "ED25519", "-out", str(PRIVATE)])
    # SPKI DER ends in the 32-byte raw public key.
    der = run(["openssl", "pkey", "-in", str(PRIVATE), "-pubout", "-outform", "DER"])
    raw = der[-32:]
    PUBLIC.parent.mkdir(parents=True, exist_ok=True)
    PUBLIC.write_text(json.dumps({
        "alg": "Ed25519",
        "public_key_b64url": b64u(raw),
        "issued_by": args.issuer,
        "note": "Attests to the public contribution record only, not to mathematical correctness or priority."
    }, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"private key: {PRIVATE}  (DO NOT COMMIT)")
    print(f"public key:  {PUBLIC}  (commit this)")
    print("add certificate-key-private.pem to .gitignore before doing anything else")


def sign(args):
    if not PRIVATE.exists():
        sys.exit(f"no private key at {PRIVATE}; run: python3 tools/certify.py genkey")
    if args.kind not in ("first-solution", "refutation", "reduction", "step", "formalization", "correction"):
        sys.exit("--kind must be first-solution|refutation|reduction|step|formalization|correction")
    payload = {
        "alg": "Ed25519",
        "certificate": {
            "problem": args.id,
            "handle": args.handle,
            "kind": args.kind,
            "pr": args.pr,
            "review": args.review or "",
            "date": args.date,
            "site": "https://yezhongsheng.github.io/math-open-problems/"
        }
    }
    body = json.dumps(payload, ensure_ascii=False, sort_keys=True, separators=(",", ":")).encode("utf-8")
    tmp = ROOT / ".cert-payload.tmp"
    sig = ROOT / ".cert-sig.tmp"
    tmp.write_bytes(body)
    try:
        run(["openssl", "pkeyutl", "-sign", "-rawin", "-inkey", str(PRIVATE),
             "-in", str(tmp), "-out", str(sig)])
        signature = sig.read_bytes()
    finally:
        tmp.unlink(missing_ok=True)
        sig.unlink(missing_ok=True)
    out = dict(payload)
    out["signature_b64url"] = b64u(signature)
    out["warning"] = ("This certificate attests only to the public record. "
                      "It does not certify correctness or priority.")
    CERT_DIR.mkdir(parents=True, exist_ok=True)
    dest = CERT_DIR / f"{args.id}-{args.handle}.json"
    dest.write_text(json.dumps(out, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(dest)


def verify(args):
    cert = json.loads(Path(args.file).read_text(encoding="utf-8"))
    payload = {k: v for k, v in cert.items() if k != "signature_b64url" and k != "warning"}
    body = json.dumps(payload, ensure_ascii=False, sort_keys=True, separators=(",", ":")).encode("utf-8")
    if not PUBLIC.exists():
        sys.exit(f"no published public key at {PUBLIC}; nothing can be verified")
    raw = unb64u(json.loads(PUBLIC.read_text(encoding="utf-8"))["public_key_b64url"])
    # Ed25519 SubjectPublicKeyInfo prefix (RFC 8410) + the 32-byte raw key.
    spki = bytes.fromhex("302a300506032b6570032100") + raw
    tmp = ROOT / ".cert-payload.tmp"
    sig = ROOT / ".cert-sig.tmp"
    pubder = ROOT / ".cert-pub.der"
    pubpem = ROOT / ".cert-pub.pem"
    tmp.write_bytes(body)
    sig.write_bytes(unb64u(cert["signature_b64url"]))
    pubder.write_bytes(spki)
    try:
        run(["openssl", "pkey", "-pubin", "-inform", "DER", "-in", str(pubder), "-out", str(pubpem)])
        run(["openssl", "pkeyutl", "-verify", "-rawin", "-inkey", str(pubpem),
             "-pubin", "-in", str(tmp), "-sigfile", str(sig)])
    except subprocess.CalledProcessError:
        print("INVALID signature")
        raise SystemExit(1)
    finally:
        for f in (tmp, sig, pubder, pubpem):
            f.unlink(missing_ok=True)
    c = cert["certificate"]
    print(f"valid signature: {c['problem']} / {c['handle']} / {c['kind']}")


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    sub = ap.add_subparsers(dest="cmd", required=True)
    g = sub.add_parser("genkey")
    g.add_argument("--issuer", default="math-open-problems maintainers")
    g.add_argument("--force", action="store_true")
    g.set_defaults(fn=genkey)
    s = sub.add_parser("sign")
    for name in ("id", "handle", "kind", "pr", "date"):
        s.add_argument("--" + name, required=True)
    s.add_argument("--review", default="")
    s.set_defaults(fn=sign)
    v = sub.add_parser("verify")
    v.add_argument("file")
    v.set_defaults(fn=verify)
    args = ap.parse_args()
    args.fn(args)


if __name__ == "__main__":
    main()
