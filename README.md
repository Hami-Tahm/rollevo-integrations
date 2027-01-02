# Rollevo for AI assistants

[Check a US B2B invoice backlog](https://rollevo.com/agents/), draft a payment reminder or request a written review from Rollevo. Use aggregate figures only. No customer ledger upload is required.

> We have 12 unpaid B2B invoices across four customers totaling USD 42,000. All are 15–90 days overdue, with no disputes or factoring. Would a Recovery Sprint fit?

## Connect a read-only assistant

[Install for Cursor or VS Code and see 17 setup guides](https://rollevo.com/agents/#install). Confirm the server URL is `https://rollevo.com/api/rollevo.mcp`. Select one installation method to avoid duplicate tool names.

Three focused skills work with the same two read-only tools. [Review aging](skills/rollevo-aging-review/SKILL.md), [compare two reporting periods](skills/rollevo-period-comparison/SKILL.md), or [draft an unsent reminder](skills/rollevo-invoice-follow-up/SKILL.md). Use aggregate balances only.

## Try a finance workflow

Download the [manual n8n workflow](examples/rollevo-n8n.json) or [Postman collection](examples/rollevo.postman_collection.json). Import the JSON file into the matching client and inspect both requests. Running the examples posts fictional totals and a separate status to Rollevo. Expect USD 15,000 overdue out of 35,000 and a draft with sent=false. No sign-in to Rollevo, scheduled jobs, email delivery or customer data. Keep x-rollevo-synthetic set to 1 for tests only. For business use, remove that header and use aggregate totals only.

For Microsoft Copilot Studio or Dify see the [connection guide](https://rollevo.com/agents/#install). If your assistant already has the read-only MCP connection but lacks the skills, install just these three in a trusted project with the [Skills CLI](https://www.skills.sh/docs/cli).

```sh
npx skills add Hami-Tahm/rollevo-integrations --skill rollevo-aging-review rollevo-period-comparison rollevo-invoice-follow-up
```

## Run the read-only tools from Vercel AI SDK or LangChain

The [runnable JavaScript example](examples/mcp/verify.mjs) connects directly to the public aging MCP endpoint. It lists the two tools and runs both with fictional data in each client. No model calls, account keys or email delivery. Tested with Node 24. The n8n sample above was also run in an isolated n8n 2.50.24 instance.

```sh
git clone https://github.com/Hami-Tahm/rollevo-integrations.git
cd rollevo-integrations/examples/mcp
npm ci --ignore-scripts
npm test
```

Expect four passes. The Vercel AI SDK uses the original names. The LangChain adapter in this example adds the server prefix, e.g. `rollevo_analyze_receivables`. The synthetic header marks these as tests. Keep it on test requests and omit it for normal usage.

## Check the connectors before installing

| Connector | Tools and health | Install instructions |
| --- | --- | --- |
| Read-only aging and unsent drafts | [Glama · Rollevo Aging](https://glama.ai/mcp/connectors/com.rollevo/aging) | [MCPRush · two tools](https://mcprush.com/hami-tahm-2/rollevo-aging-mcp) |
| Service inquiries and approved client requests | [Glama · Rollevo](https://glama.ai/mcp/connectors/com.rollevo/receivables) | [MCPRush · five tools](https://mcprush.com/rollevo/rollevo-mcp) |

[![M8ven Score](https://m8ven.ai/badge/mcp/hami-tahm-rollevo-integrations-8msphw?v=32e1ec3de81ed1aa955cb847c0ab3b7f)](https://m8ven.ai/mcp/hami-tahm-rollevo-integrations-8msphw?s=readme&mp=tr0po0.hfiL9tEEMM_U8X4i9QEQPj)

## License and scope

The [MIT License](./LICENSE) covers the integration files in this repository, including the plugin manifests, MCP configuration, OpenAPI definitions, skills, examples and accompanying documentation.

**Brand assets are excluded.** Tahm Digital Ventures Inc. reserves all rights in the Rollevo name, trademarks, logos and artwork, including all images under [assets](./assets/) and [plugins/rollevo-aging/assets](./plugins/rollevo-aging/assets/). No trademark rights are granted. When distributing your own version, replace the logos and update the branding references unless you have separate permission.

Rollevo’s backend, business logic, customer data and hosted services remain proprietary and outside the scope of this license. The public API definitions describe how to connect to the service. They grant no access to private systems or data.

## Read-only utilities for US businesses

For analysis and drafting only, select **rollevo-aging** from the Claude Code or Codex marketplace below. Choose one connector to avoid duplicate tool names. This variant has two tools, no sign-in, no service requests and no billing. Provide aggregate USD totals only. Never provide customer names or invoice files.

- [Public OpenAPI 3.1](https://rollevo.com/openapi.json) for HTTP clients and custom actions
- [Plugin download](https://rollevo.com/assets/rollevo-readonly.zip) and [sample session](https://rollevo.com/agents/)
- Streamable HTTP endpoint `https://rollevo.com/api/rollevo.mcp` without authentication
- Claude Code after marketplace setup: `claude plugin install rollevo-aging@rollevo-tools`
- Codex CLI after marketplace setup: `codex plugin add rollevo-aging@rollevo-tools`

```sh
curl https://rollevo.com/api/public/analyze_receivables/ -H 'Content-Type: application/json' -d '{"current_usd":20000,"days_1_30_usd":8000,"days_31_60_usd":4000,"days_61_90_usd":2000,"days_91_plus_usd":1000}'
curl https://rollevo.com/api/public/draft_follow_up/ -H 'Content-Type: application/json' -d '{"status":"missing_document"}'
```

The first example returns $15,000 past due out of $35,000 open (42.86%). The second returns an unsent draft with placeholders. The separate full-service connector below includes service requests and private checkout lookup.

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

These integrations use the read-only endpoint `https://rollevo.com/api/rollevo.mcp`. It offers two tools, `analyze_receivables` and `draft_follow_up`. Use aggregate USD balances only. No signup, file uploads, emails sent or payment actions. The full service connector above is separate.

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
[Download the Agent Plugin ZIP](https://github.com/Hami-Tahm/rollevo-integrations/releases/download/v1.4.0/rollevo-readonly.zip) or use this repository at its root. The Agent Plugins 1.0 manifests (plugin.json and mcp.json) expose the free, read-only tools. If your client accepts a URL instead, add https://rollevo.com/api/rollevo.mcp as a Streamable HTTP MCP server without credentials. [Watch the sample MCP session](https://rollevo.com/assets/rollevo-mcp-walkthrough.mp4).
