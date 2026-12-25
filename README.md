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

## Free aging analysis for Gemini CLI and Grok

These integrations use the read-only endpoint `https://rollevo.com/api/receivables/`. It offers two tools, `analyze_receivables` and `draft_follow_up`. Use aggregate USD balances only. No signup, file uploads, emails sent or payment actions. The full service connector above is separate.

### Gemini CLI
```sh
gemini extensions install https://github.com/Hami-Tahm/rollevo-integrations
```
Restart Gemini CLI and check /mcp. Try “Use Rollevo to analyze $20,000 current, $8,000 at 1–30 days late, $4,000 at 31–60, $2,000 at 61–90 and $1,000 over 90. Last month $12,000 was overdue.”

### Grok Responses API
With your own API key in XAI_API_KEY, run this from the repository root. The provider may charge for API use. [Example request](./grok-responses.json) · [Remote MCP documentation](https://docs.grok.com/developers/tools/remote-mcp).
```sh
curl -fsS https://api.grok.com/v1/responses \
  -H "Authorization: Bearer $XAI_API_KEY" \
  -H 'Content-Type: application/json' \
  -d @grok-responses.json
```
Expected figures for the sample: $35,000 open, $15,000 overdue (42.86%), $3,000 over 60 days, and a $3,000 increase in past due (25%).

### Grok Build and Agent Plugins
[Download the Agent Plugin ZIP](https://github.com/Hami-Tahm/rollevo-integrations/releases/download/v1.2.0/rollevo-agent-plugin.zip) or use this repository at its root. The Agent Plugins 1.0 manifests (plugin.json and mcp.json) expose the free, read-only tools. If your client accepts a URL instead, add https://rollevo.com/api/rollevo.mcp as a Streamable HTTP MCP server without credentials. [Watch the sample MCP session](https://rollevo.com/assets/rollevo-mcp-walkthrough.mp4).
