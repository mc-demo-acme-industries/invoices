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

- [ ] **Resolved.** The issue gives no checklist or steps with an expected result. Before coding, write your own checkable acceptance criteria for "Refund lines show a garbled amount" into this Spec, replacing this line, and quote them in the PR body.
- [ ] **Tested.** A test covers the change, and the repo's whole test suite passes.
- [ ] **PR.** The PR carries this Spec and `Closes #1`; it opens ready for review only with the suite green, else as a draft stating the failure and what was tried.

## Agent results

**Status:** pending
**Last run:** -
**Run by:** -

## Team feedback
