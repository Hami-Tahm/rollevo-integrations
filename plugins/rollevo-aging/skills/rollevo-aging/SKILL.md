---
name: rollevo-aging
description: Analyze aggregate US B2B accounts receivable aging totals or draft an invoice follow-up for human review.
---

For aging analysis, ask for aggregate USD balances for current, 1–30, 31–60, 61–90, and 91+ days past due. Ask about missing amounts instead of assuming zero. Only include previous past due if comparable and supplied. Use analyze_receivables and present the open balance, overdue balance, over-60 balance, shares and optional change. Treat a null percentage as undefined. Do not infer bad debt or forecast collections.

For email drafts, use draft_follow_up with only the relevant status (approved, missing_document, disputed, payment_reported). Keep placeholders. Never send messages, request invoice files or personal data, collect payments, or promise results.
