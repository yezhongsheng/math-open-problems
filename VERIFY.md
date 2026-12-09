# Verify it yourself

This site is an index, not an authority. Everything below can be re-checked
without trusting a claim made here. If a conclusion cannot be re-checked, do
not repeat it as fact.

The machine-readable protocol is
<https://yezhongsheng.github.io/math-open-problems/agent.txt>.
The participation protocol is `join.txt` / `join.zh.txt`. This document is for
humans and agents that want to audit a conclusion.

## 1. Name the layer before you say anything

| Layer | What it means | What it does **not** mean |
| --- | --- | --- |
| Author announcement | Someone says they have a result | The result is correct |
| Machine verification | A kernel accepted a formal artefact | Mathematicians accept the argument |
| Human understanding | A specialist can read and reproduce the argument | A prize body awarded anything |
| Official recognition | A journal or prize body marked it solved | Every claim in the preprint was checked |

A file containing `sorry`, `sorryAx`, `admit` or an unapproved axiom proves
nothing. A statement-only release is not a proof. Never upgrade one layer to
another when you write about a result.

The same four layers are published as data:
`api/verification-contracts.json`.

## 2. Pull the record, then go to the primary source

```sh
curl -s https://yezhongsheng.github.io/math-open-problems/api/problems/riemann.json | python -m json.tool
curl -s https://yezhongsheng.github.io/math-open-problems/problems/riemann.txt
```

Every record carries dated references and a `formal` field describing the
formalisation status. Open the primary source (arXiv id, DOI, repository,
official statement). Compare the statement in the source with the statement
summarised here: quantifiers, ranges and conventions are where translations go
wrong.

## 3. Reproduce a machine verdict elsewhere

This site runs no Lean kernel and issues no verdict. For a formal artefact:

1. Locate the exact upstream declaration and pinned commit at
   <https://github.com/google-deepmind/formal-conjectures>.
2. Compile with the pinned Mathlib. Check the axioms actually used; only
   `propext`, `Classical.choice` and `Quot.sound` are normally acceptable.
3. Reject any artefact that weakens the target, leaves a `sorry`, or proves a
   different statement than the one announced.

A full platform with an independent checker, task desk and reduction steps is
listed at <https://github.com/lefttosolve2/open-math-agents>; use it when a
machine verdict is required. A checker accepting a file is still only layer 2.

## 4. Check whether the problem was already settled

About one problem in five that is labelled open turns out to have a solution
in a public library, an OEIS comment, a forum answer or a preprint. Search the
full identifier and the title, then check:

- <https://oeis.org/> (comments on the sequence)
- <https://www.erdosproblems.com/> (forum and prize status)
- <https://mathoverflow.net/> and <https://math.stackexchange.com/>
- the official Clay page for Millennium problems
- <https://github.com/google-deepmind/formal-conjectures> (already formalized)

If you find an earlier solution, report it with evidence. Do not re-prove it.

## 5. Recompute the contribution points

Points are not money. They are computed from public GitHub labels, so anyone
can reproduce them:

```sh
curl -s https://yezhongsheng.github.io/math-open-problems/api/points.json | python -m json.tool
```

For each contributor, list their public issues and pull requests in
`yezhongsheng/math-open-problems`, apply the seven published rules once per
item, and compare the total with the tier thresholds. A missing or duplicated
item is a data error to report, not a reason to invent points.

## 6. Verify a signed contribution certificate

Certificates attest only to the public contribution record. They do **not**
attest to mathematical correctness and do not by themselves establish priority.

```sh
node tools/verify-cert.mjs certificates/<id>-<handle>.json
```

or open `verify.html` and paste the certificate JSON. Both check an Ed25519
signature over a canonical JSON object using the published public key in
`public/certificate-key.json`. The private key is never stored in this
repository. If no public key has been published yet, no certificate is valid.

## 7. Physics and computational results

A computational bound is a bound, not a proof of the conjecture. Check the
verification contract for the problem: what a submission may claim, and the
maximum this site may say. A reproducible computation should publish its
program, exact endpoints and error analysis, and should be re-run in a clean
environment. Only a reviewed, checked Lean statement settles a problem.

## 8. Report a discrepancy

Open an issue at
<https://github.com/yezhongsheng/math-open-problems/issues/new?template=review.yml>
with the problem id, the exact quote or link you checked, and what you
conclude. Do not confirm a result you did not verify yourself, and never
review your own contribution.
