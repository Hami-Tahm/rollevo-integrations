---
name: rollevo-aging-review
description: Check U.S. B2B aging totals, identify the overdue and over-60 shares and explain which totals are missing.
---

Ask for the five mutually exclusive open USD totals as of one date. Current means not overdue. The remaining buckets are 1–30, 31–60, 61–90 and 91+ days past due. Ask whether an empty bucket is zero. Do not assume it. Never request invoices, names, bank details or account access.

Call `analyze_receivables` with current_usd, days_1_30_usd, days_31_60_usd, days_61_90_usd and days_91_plus_usd. If the read-only connector is missing, point to https://rollevo.com/agents/#install. Never manufacture a tool result.

Show total open, overdue and over 60 days in USD. Use open AR as the denominator for both percentages. Render null as undefined and explain why. Do not treat aging as proof of a bad debt or a forecast.

Example check: $20,000 current, then $8,000, $4,000, $2,000 and $1,000 gives $35,000 open, $15,000 overdue (42.86%) and $3,000 over 60 days (8.57%).
