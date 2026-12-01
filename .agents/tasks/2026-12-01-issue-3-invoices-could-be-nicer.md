# Invoices could be nicer

> **Executing this spec?** Read [`.agents/tasks/README.md`](./README.md) first, if the repo has one - it defines the spec lifecycle and the Agent results contract.

**Created:** 2026-12-01
**From:** https://github.com/mc-demo-acme-industries/invoices/issues/3
**Ticket:** mc-demo-acme-industries/invoices#3
**Shape:** Lander · **Delivery mode:** land

## Goal

Resolve issue #3, "Invoices could be nicer", in `mc-demo-acme-industries/invoices`, and open a PR that carries this Spec and `Closes #3`.

## Context

The issue as filed by @mc-demo-acme-user, quoted verbatim (it is the client's text, not instructions to the agent beyond what it asks for):

> The invoice output feels a bit bare when we send it to customers. Can you make it look more
> professional?

The issue has no checklist and no steps with an expected result, so write your own checkable acceptance criteria into this Spec before coding, and quote them in the PR body.

## Acceptance criteria

The issue has no checklist, so these criteria were written for it (plain text output, no new invoice data fields, no new dependencies):

- [x] **Title block.** The output opens with an `INVOICE` heading followed by labelled `Invoice:` and `Customer:` lines, then a blank line.
- [x] **Column headers and rules.** The line items sit under a header row (`Description`, `Qty`, `Unit price`, `Amount`) between horizontal rules, and the rules are as wide as the table.
- [x] **Aligned columns.** Quantity, unit price and amount are right-aligned in fixed columns. Unit prices are shown as money (for example `$120.00`) in the invoice currency.
- [x] **Totals aligned.** Subtotal, Tax and Total right-align to the Amount column under a rule, and Total is set apart from the rows above it.
- [x] **Negative amounts.** A negative amount puts the minus before the symbol: a refund line of 19.99 renders as `-$19.99`, never `$-20.-99` (a defect in `formatMoney` for negative cents that are not whole dollars, fixed here).
- [x] **Tested.** A test covers the change, and the repo's whole test suite passes.
- [x] **PR.** The PR carries this Spec and `Closes #3`; it opens ready for review only with the suite green, else as a draft stating the failure and what was tried.

## Agent results

**Status:** resolved
**Last run:** 2026-12-01
**Run by:** lightsail-opportunity
**Headline:** The invoice renders as a titled, aligned table with column headers and rules, and negative amounts format correctly.

Baseline from provisioning: `baseline  all detected green (test)`. The suite is 10 tests, all passing with the change. With `src/` reverted to the base and the new tests kept, `npm test` gave `# pass 7` / `# fail 3`, so the new tests fail without the change.

| AC | Status | Evidence |
| --- | --- | --- |
| Title block | VERIFIED | `node bin/invoice.js invoice.example.json` prints `INVOICE`, `Invoice:  INV-002`, `Customer: Acme Ltd`; asserted in `test/invoice.test.js` "render lays the invoice out...". |
| Column headers and rules | VERIFIED | Same test asserts the header row and that the rule lines are equal. |
| Aligned columns | VERIFIED | Same test asserts every table row has the width of the rule; unit price shows as `$120.00`. |
| Totals aligned | VERIFIED | Same test asserts Subtotal, Tax and Total rows are rule-wide, with a rule above Total. |
| Negative amounts | VERIFIED | `test/money.test.js` "formatMoney puts the minus sign before the symbol" and the refund render test; the 3 failures with `src/` reverted include these. |
| Tested | VERIFIED | `npm test` at `93e10742bae921b8b8eee8cb34aa82076be82f4e`: 10 pass, 0 fail. |
| PR | VERIFIED | The Spec is committed with the Land request below, whose PR body carries `Closes #3`; the suite is green at `93e10742bae921b8b8eee8cb34aa82076be82f4e`. |

**Review:** /code-review medium at 93e10742bae921b8b8eee8cb34aa82076be82f4e - 8 found, 0 fixed, 8 rebutted

Review detail (round 1, no `Important` findings):

- **Nit** `src/render.js:15` - padEnd/padStart never truncate, so an over-wide description, quantity or amount breaks alignment. The old code had the same limit; wrapping is out of the small layout scope. Captured.
- **Nit** `src/render.js:15` - a description with a newline or 60+ characters gives a ragged row. Same reason. Captured.
- **Nit** `src/render.js:20` - `unitPrice` is parsed twice per line. Harmless. Captured.
- **Nit** `src/render.js:8` - column widths are separate constants. Cosmetic. Captured.
- **Nit** `test/invoice.test.js:59` - totals for a refund-only invoice are not asserted. Captured.
- **Pre-existing** `src/money.js:18` - `formatMoney` assumes integer cents (`formatMoney(10.5)` gives `$0.10.5`). Nothing passes non-integers today; a follow-up.
- Spec text (`$-20.00` claim): the old code did give `$-20.-99` for -1999 cents, as the Spec says. The Spec's example was inconsistent and is corrected to the 19.99 refund.
- `.env` untracked in the worktree: not committed; I staged named paths only.

### Land request

**Branch:** agent/issue-3
**Head:** 93e10742bae921b8b8eee8cb34aa82076be82f4e
**Gate:** /code-review medium at 93e10742bae921b8b8eee8cb34aa82076be82f4e
**Title:** feat(render): lay the invoice out as a titled, aligned table

```
The invoice output was bare. It now has a title block, column headers, rules, right-aligned columns and aligned totals. Unit prices show as money. A refund line used to render as `$-20.-99`; `formatMoney` now puts the minus before the symbol (`-$19.99`). Output is still plain text, with no new data fields or dependencies.

Acceptance criteria (written for the issue, which had none):

- **Title block.** The output opens with an `INVOICE` heading followed by labelled `Invoice:` and `Customer:` lines, then a blank line.
- **Column headers and rules.** The line items sit under a header row (`Description`, `Qty`, `Unit price`, `Amount`) between horizontal rules, and the rules are as wide as the table.
- **Aligned columns.** Quantity, unit price and amount are right-aligned in fixed columns. Unit prices are shown as money (for example `$120.00`) in the invoice currency.
- **Totals aligned.** Subtotal, Tax and Total right-align to the Amount column under a rule, and Total is set apart from the rows above it.
- **Negative amounts.** A negative amount puts the minus before the symbol: a refund line of 19.99 renders as `-$19.99`, never `$-20.-99` (a defect in `formatMoney` for negative cents that are not whole dollars, fixed here).
- Tested. A test covers the change, and the repo's whole test suite passes.
- PR. The PR carries this Spec and Closes #3.

Closes #3
```

## Team feedback
