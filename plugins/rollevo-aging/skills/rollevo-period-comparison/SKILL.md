---
name: rollevo-period-comparison
description: Compare past-due accounts receivable between reporting periods and explain the dollar and percentage change.
---

Confirm both periods cover the same business, currency and portfolio. Request only five aggregate current-period USD balances, in order from current to 91+ days, and the prior overdue total excluding current. Ask for missing data. Do not request ledger uploads.

Use `analyze_receivables` with current_usd, days_1_30_usd, days_31_60_usd, days_61_90_usd, days_91_plus_usd and previous_past_due_usd. If totals are not comparable, omit the prior input and explain why. Connect at https://rollevo.com/agents/#install if unavailable.

Report current overdue dollars, prior overdue dollars and the signed change. Use the prior overdue total as the change denominator. With zero prior overdue, show only dollar change and say the percentage is undefined. A decrease does not prove payment. Distinguish write-offs and credits from collections.

Example check: from $12,000 to $15,000 is up $3,000 or 25%. This is not the overdue share of open AR.
