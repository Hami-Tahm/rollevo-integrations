# Rollevo for AI assistants

[Check a US B2B invoice backlog](https://rollevo.com/agents/), draft a payment reminder or request a written review from Rollevo. Use aggregate figures only. No customer ledger upload is required.

> We have 12 unpaid B2B invoices across four customers totaling USD 42,000. All are 15–90 days overdue, with no disputes or factoring. Would a Recovery Sprint fit?

## Install one way

**Remote MCP** — add `https://rollevo.com/api/mcp/` as a Streamable HTTP server in a compatible client. Keep the trailing slash. No account is required for the fit check. [Official registry record](https://registry.modelcontextprotocol.io/v0.1/servers/com.rollevo%2Freceivables/versions/latest).

**Claude Code** — run these in your terminal.

```sh
claude plugin marketplace add Hami-Tahm/rollevo-integrations
claude plugin install rollevo@rollevo-tools
```

**Codex CLI**

```sh
codex plugin marketplace add Hami-Tahm/rollevo-integrations
codex plugin add rollevo@rollevo-tools
```

**REST or custom GPT Actions** — [import OpenAPI 3.1](https://rollevo.com/assets/rollevo-openapi.json). Use JSON POST requests with the exact paths in the definition. Try the read-only service lookup:

```sh
curl -fsS https://rollevo.com/api/agent/get_services/ -H 'Content-Type: application/json' -d '{}'
```

## Tools

| Operation | Purpose |
|---|---|
| get_services | Scope, pricing and engagement terms |
| check_sprint_fit | Aggregate US B2B eligibility screen |
| draft_follow_up | Generate a draft for human review. No email is sent. |
| request_review | Submit a request only after showing the fields and getting explicit consent. Reuse the same request ID for retries. |
| get_sprint_invoice | Return the issued Stripe link for one authorized installment on explicit request in a private session. |

## Privacy and payment

Read the [privacy policy](https://rollevo.com/privacy/) before requesting a review. Do not share debtor identities, banking credentials, invoices or card data with an assistant. For signed engagements, prefer [private code entry](https://rollevo.com/pay/) to keep the code out of your chat history. Verify the installment and complete payment yourself on Stripe. Retrieving a link never charges a card or confirms payment. Contact [Rollevo](https://rollevo.com/contact/) for help. Never put codes or payment links in public issues.
