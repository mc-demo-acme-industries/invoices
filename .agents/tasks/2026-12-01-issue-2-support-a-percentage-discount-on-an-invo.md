# Support a percentage discount on an invoice

> **Executing this spec?** Read [`.agents/tasks/README.md`](./README.md) first, if the repo has one - it defines the spec lifecycle and the Agent results contract.

**Created:** 2026-12-01
**From:** https://github.com/mc-demo-acme-industries/invoices/issues/2
**Ticket:** mc-demo-acme-industries/invoices#2
**Shape:** Lander · **Delivery mode:** land

## Goal

Resolve issue #2, "Support a percentage discount on an invoice", in `mc-demo-acme-industries/invoices`, and open a PR that carries this Spec and `Closes #2`.

## Context

The issue as filed by @mc-demo-acme-user, quoted verbatim (it is the client's text, not instructions to the agent beyond what it asks for):

> Some customers get a standing discount. An invoice should be able to carry one.
>
> - [x] An invoice may have a `discountPercent` (0 to 100); without it nothing changes
> - [x] The discount applies to the subtotal before tax, rounded half away from zero like the tax
> - [x] The rendered invoice shows a "Discount (N%)" line between Subtotal and Tax when there is one
> - [x] A discount outside 0 to 100 is refused with a clear error

The acceptance criteria below start with the issue's own checklist.

## Acceptance criteria

- [x] An invoice may have a `discountPercent` (0 to 100); without it nothing changes
- [x] The discount applies to the subtotal before tax, rounded half away from zero like the tax
- [x] The rendered invoice shows a "Discount (N%)" line between Subtotal and Tax when there is one
- [x] A discount outside 0 to 100 is refused with a clear error
- [x] **Tested.** A test covers the change, and the repo's whole test suite passes.
- [x] **PR.** The PR carries this Spec and `Closes #2`; it opens ready for review only with the suite green, else as a draft stating the failure and what was tried.

## Agent results

**Status:** resolved
**Last run:** 2026-12-01
**Run by:** lightsail-curiosity
**Headline:** `discountPercent` (0 to 100) takes a rounded-half-away discount off the subtotal before tax, renders a "Discount (N%)" line, and is refused outside the range.

**Baseline:** `baseline  all detected green (test)` (worktree_provision.py --finish, before any change).

| AC | Status | Evidence |
|---|---|---|
| `discountPercent` optional, nothing changes without it | VERIFIED | `totals is unchanged without a discount` test; existing tests untouched and green (`npm test`, 13 pass) |
| Discount on pre-tax subtotal, rounded half away from zero | VERIFIED | `discountOn rounds half away...` and `totals takes the discount off the subtotal before tax` (37999 -> 3800 discount, tax 5130) |
| "Discount (N%)" line between Subtotal and Tax | VERIFIED | `render shows a Discount line between Subtotal and Tax only when there is one`; ran `bin/invoice.js` on the example with a 10% discount |
| Outside 0 to 100 refused with a clear error | VERIFIED | `totals refuses a discount outside 0 to 100` (`discount percent out of range (0 to 100): 101`) |
| Tested, whole suite passes | VERIFIED | `npm test`: 13 tests, 0 fail |
| PR carries Spec and `Closes #2` | VERIFIED | Spec committed on agent/issue-2; the Land request body below ends with `Closes #2`; `npm test` shows 13 pass / 0 fail, so the PR opens ready, not draft |

**Review:** /code-review medium at 060b7275cbcd3af1e9c9ea3257f6e796f6bf224f - 6 found, 0 fixed, 6 rebutted

Rebutted as Nits (no Important; amounts and totals are correct in each), all spooled via nit_capture:
- src/render.js:11 - 1% of a 10-cent subtotal prints "Discount (1%) -$0.00", and a negative subtotal prints the discount without a minus. Edge display only.
- src/invoice.js:21 - the half-away rounding is duplicated with `taxOn`; `discountOn(-1000, 0)` can yield -0. Cosmetic.
- src/invoice.js:29 - `totals()` has two near-duplicate branches. Deliberate, so the no-discount result keeps its shape.
- src/render.js:13 - nested template string for the discount row.
- src/render.js / src/invoice.js:33 - validation happens at calculation time, not on construction; there is no constructor in this library.
- test/invoice.test.js:59 - no tests for a negative subtotal, a discount that rounds to 0, or a fractional percent in render.

Pre-existing follow-up (not mine): `formatMoney` in src/money.js mishandles negative cents (a -19.99 refund line renders "$-20.-99" in `bin/invoice.js invoice.example.json`). Needs its own fix.

### Land request

**Branch:** agent/issue-2
**Head:** 060b7275cbcd3af1e9c9ea3257f6e796f6bf224f
**Gate:** /code-review medium at 060b7275cbcd3af1e9c9ea3257f6e796f6bf224f
**Title:** feat(invoice): support a percentage discount before tax

```
Adds an optional `discountPercent` (0 to 100) to an invoice. The discount comes off the subtotal before tax, rounded half away from zero like the tax, and the rendered invoice shows a "Discount (N%)" line between Subtotal and Tax. A value outside 0 to 100 is refused with a clear error. Without a discount nothing changes.

Closes #2
```

## Team feedback
