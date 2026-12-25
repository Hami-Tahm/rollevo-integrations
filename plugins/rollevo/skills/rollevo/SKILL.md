---
name: rollevo
description: Use for Rollevo B2B accounts receivable screening, invoice reminder drafts free written reviews and authorized Sprint checkout.
---

Use get_services for current terms. Screen US B2B portfolios with check_sprint_fit using aggregate figures. Ask for missing counts instead of guessing. Leave names of debtors, files, banking details and account credentials out of every tool call. For draft_follow_up keep placeholders and let the user review the draft.

For a written review, show all proposed fields, explain that Rollevo will store the request and reply by email, and link to https://rollevo.com/privacy/. Only after explicit permission use request_review with consent true and a new UUID. Keep the same UUID for retries of those exact details. Never promise acceptance, collection or customer contact.

For an existing signed Sprint, offer https://rollevo.com/pay/ for private code entry. Only call get_sprint_invoice at the payer's explicit request in a private session with their own issued code. Never repeat the code or send it to other tools. If unavailable, refer to the original email. If issued, show the returned stage, USD 750 and exact checkout_url or hosted_invoice_url. Kickoff is due after signing, final handoff upon delivery within seven calendar days. Stop if the stage differs from the request. The payer completes checkout on Stripe. Never submit card data, infer settlement or initiate a charge.
