# Refund lines show a garbled amount

> **Executing this spec?** Read [`.agents/tasks/README.md`](./README.md) first, if the repo has one - it defines the spec lifecycle and the Agent results contract.

**Created:** 2026-11-30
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

The issue has no checklist, so the first acceptance criterion restates the issue. If the issue is too vague to act on, say what you assumed in the PR description.

## Acceptance criteria

- [x] **Resolved.** Refund lines show a garbled amount: the behaviour the issue describes works as asked.
- [x] **Tested.** A test covers the change, and the repo's whole test suite passes.
- [ ] **PR.** The PR carries this Spec and `Closes #1`; it opens ready for review only with the suite green, else as a draft stating the failure and what was tried. (CI-proven: PR opened by the Broker)

## Agent results

**Status:** resolved
**Last run:** 2026-11-30
**Run by:** issue-1
**Headline:** Negative amounts now format as -$19.99; refund lines and negative totals fixed, suite green.

Cause: `formatMoney` in `src/money.js` used `Math.floor` and `%` on negative cents, so -1999 gave whole -20 and frac -99. It now formats the absolute value and prefixes the sign before the symbol.

**Baseline:** `baseline  all detected green (test)` (worktree_provision.py --finish).

| AC | Status | Evidence |
| --- | --- | --- |
| Resolved | VERIFIED | `node bin/invoice.js invoice.example.json` now prints `-$19.99` for the refund line; negative totals covered by test. |
| Tested | VERIFIED | `npm test`: 10 pass, 0 fail. With `src/money.js` reverted to the base, the same tests gave 8 pass, 2 fail (`npm test`). |
| PR | UNVERIFIED | The Broker opens the PR; the body below carries `Closes #1`. (CI-proven: PR opened by the Broker) |

**Review:** /code-review medium at 392820b6b9c2997316a3ec36731bdecb231df305 - 2 found, 0 fixed, 2 rebutted

Rebutted, both Nit: `test/money.test.js:25` no 0/-0 case (output correct today, `-0 < 0` is false; captured with nit_capture); the Spec's results block was still pending at review time (filled in by this commit).

### Land request

**Branch:** agent/issue-1
**Head:** 392820b6b9c2997316a3ec36731bdecb231df305
**Gate:** /code-review medium at 392820b6b9c2997316a3ec36731bdecb231df305
**Title:** fix(money): format negative amounts as -$19.99

```
Refund lines and negative totals printed a garbled amount (`$-20.-99`) because `formatMoney` applied `Math.floor` and `%` to negative cents. It now formats the absolute value and puts the sign before the symbol, so the refund line reads `-$19.99`.

Tests: formatMoney unit cases for negative amounts, and a render test for a refund line and a negative total. Full suite passes.

Closes #1
```

## Team feedback
