# Refund lines show a garbled amount

> **Executing this spec?** Read [`.agents/tasks/README.md`](./README.md) first, if the repo has one - it defines the spec lifecycle and the Agent results contract.

**Created:** 2026-12-01
**From:** https://github.com/mc-demo-acme-industries/invoices/issues/1
**Ticket:** mc-demo-acme-industries/invoices#1
**Shape:** Lander · **Delivery mode:** land

## Goal

Resolve issue #1, "Refund lines show a garbled amount", in `mc-demo-acme-industries/invoices`, and open a PR that carries this Spec and `Closes #1`.

## Context

The issue as filed by @mc-demo-acme-user, quoted verbatim (it is the client's text, not instructions to the agent beyond what it asks for):

> When an invoice has a refund line (a negative quantity), the amount prints wrong. With
> `invoice.example.json`:
>
> ```
> $ node bin/invoice.js invoice.example.json
> ...
> Refund: duplicate hosting        -1 x    19.99      $-20.-99
> ```
>
> It should read `-$19.99`. Any negative amount is affected, including a negative total.

The issue has no checklist and no steps with an expected result, so write your own checkable acceptance criteria into this Spec before coding, and quote them in the PR body.

## Acceptance criteria

- [x] **Refund line.** `node bin/invoice.js invoice.example.json` prints the refund line's amount as `-$19.99` (not `$-20.-99`).
- [x] **Any negative amount.** `formatMoney` renders every negative amount as `-` + symbol + magnitude, for all currencies: `formatMoney(-1999)` is `-$19.99`, `formatMoney(-5)` is `-$0.05`, `formatMoney(-123456, "NZD")` is `-NZ$1,234.56`.
- [x] **Negative total.** An invoice whose total is negative renders the Subtotal, Tax and Total lines as `-$x.xx` with the correct magnitude.
- [x] **No regression.** Zero and positive amounts format exactly as before.
- [x] **Tested.** A test covers the change, and the repo's whole test suite passes.
- [x] **PR.** The PR carries this Spec and `Closes #1`; it opens ready for review only with the suite green, else as a draft stating the failure and what was tried.

## Agent results

**Status:** resolved
**Last run:** 2026-12-01
**Run by:** lightsail-curiosity
**Headline:** Negative amounts now print as `-$19.99` instead of `$-20.-99`; the cause was `formatMoney` splitting a negative cent count, fixed with three new tests and the suite green (11 of 11).

**Baseline:** `baseline  all detected green (test)` (worktree_provision.py --finish, before any change; `npm ci` exit 0).

**Cause:** `formatMoney` in `src/money.js` used `Math.floor(cents / 100)` and `cents % 100` on a negative count, so -1999 became whole `-20` and fraction `-99`. Fixed by formatting the magnitude and putting the sign before the symbol.

| AC | Status | Evidence |
| --- | --- | --- |
| Refund line | VERIFIED | `node bin/invoice.js invoice.example.json` now prints `Refund: duplicate hosting  -1 x  19.99  -$19.99`; before the change it printed `$-20.-99`. |
| Any negative amount | VERIFIED | `test/money.test.js` "puts the minus sign before the symbol" covers USD, NZD and EUR. Red before the fix (3 new tests failed, `npm test` showed `# fail 3`), green after (`# pass 11`, `# fail 0`). |
| Negative total | VERIFIED | `test/invoice.test.js` "negative total" asserts Subtotal -$100.00, Tax -$15.00, Total -$115.00. |
| No regression | VERIFIED | The existing zero, positive and thousands-separator tests pass unchanged (11 of 11). |
| Tested | VERIFIED | `npm test`: 11 pass, 0 fail. |
| PR | UNVERIFIED | The Broker opens the PR; the body below carries the Spec and `Closes #1`. (CI-proven: PR opened by the Broker) |

**Review:** /code-review medium at f7a2143c6da39952dd3a5a274418faf6ae2739d0 - 4 found, 0 fixed, 4 rebutted

Review residue (no `Important`; all 4 recorded, none fixed):
- **Nit** src/money.js:18 - `formatMoney(-0.4)` prints `-$0.00`. Needs a non-integer cent input; `toCents` only yields integers. Captured with nit_capture.py.
- **Nit** test/money.test.js:29 - no explicit `formatMoney(-0)` or negative-USD-with-separator test; covered by the NZD case, zero unchanged. Captured with nit_capture.py.
- **Nit** this Spec's Status block was still `pending` at review time; filled in by this commit.
- **Pre-existing** repo root has no `.gitignore`, and `.env` is untracked in the worktree; a `git add -A` would stage it. Not in scope. The comment on issue #1 was refused by the sandbox classifier, so this follow-up is recorded here only: add a `.gitignore` covering `.env`. I staged explicit paths only.

### Land request

**Branch:** agent/issue-1
**Head:** f7a2143c6da39952dd3a5a274418faf6ae2739d0
**Gate:** /code-review medium at f7a2143c6da39952dd3a5a274418faf6ae2739d0
**Title:** fix: print negative amounts as -$19.99 instead of $-20.-99

```
Closes #1

Refund lines (negative quantity) printed a garbled amount, e.g. `$-20.-99` for -$19.99. `formatMoney` split a negative cent count with `Math.floor` and `%`, so the sign landed in both the whole and fraction parts. It now formats the magnitude and puts the sign before the symbol. Negative totals, subtotals and tax are fixed by the same change.

Acceptance criteria (the issue had no checklist):
- `node bin/invoice.js invoice.example.json` prints the refund line as `-$19.99`.
- `formatMoney` renders every negative amount as `-` + symbol + magnitude, in all currencies.
- A negative total renders Subtotal, Tax and Total as `-$x.xx` with the right magnitude.
- Zero and positive amounts format exactly as before.

Tests: three new tests (money and render); `npm test` is 11 pass, 0 fail.
```

## Team feedback
