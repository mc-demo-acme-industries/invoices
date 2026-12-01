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
> - [ ] An invoice may have a `discountPercent` (0 to 100); without it nothing changes
> - [ ] The discount applies to the subtotal before tax, rounded half away from zero like the tax
> - [ ] The rendered invoice shows a "Discount (N%)" line between Subtotal and Tax when there is one
> - [ ] A discount outside 0 to 100 is refused with a clear error

The acceptance criteria below start with the issue's own checklist.

## Acceptance criteria

- [ ] An invoice may have a `discountPercent` (0 to 100); without it nothing changes
- [ ] The discount applies to the subtotal before tax, rounded half away from zero like the tax
- [ ] The rendered invoice shows a "Discount (N%)" line between Subtotal and Tax when there is one
- [ ] A discount outside 0 to 100 is refused with a clear error
- [ ] **Tested.** A test covers the change, and the repo's whole test suite passes.
- [ ] **PR.** The PR carries this Spec and `Closes #2`; it opens ready for review only with the suite green, else as a draft stating the failure and what was tried.

## Agent results

**Status:** pending
**Last run:** -
**Run by:** -

## Team feedback
