# Linkwoven for AI agents

Share an HTML report, deck, dashboard, PDF or Markdown document from your AI assistant and get a
private link. Choose who can open it, update it without changing the link, and see who opened it.

[Linkwoven](https://linkwoven.com) · [Docs for agents](https://linkwoven.com/docs/agents)

## Install

| Where                              | How                                                                                                                                                                          |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Claude (chat, Cowork, Claude Code) | Add Linkwoven from the connectors and plugins directory, or in Claude Code: `/plugin marketplace add valentin7/linkwoven-plugins` then `/plugin install linkwoven@linkwoven` |
| ChatGPT and Codex                  | Add Linkwoven from the plugin directory                                                                                                                                      |
| Gemini CLI                         | `gemini extensions install https://github.com/valentin7/linkwoven-plugins`                                                                                                   |
| Grok Build                         | `/marketplace`, then install `linkwoven`                                                                                                                                     |
| Any MCP client                     | Remote server `https://api.linkwoven.com/mcp` (OAuth), or local `npx -y linkwoven mcp`                                                                                       |

You sign in with your Linkwoven account the first time a tool runs. Without an account the local
CLI can still publish public links that are removed after 7 days.

## What it can do

- `publish_document`: publish a document; private by default (verified email or invited people).
- `update_document`: replace the content behind an existing link; the URL and permissions stay.
- `share_document`: invite people, change access, or add a link for another audience.
- `list_documents`, `get_views`: find documents and see who viewed them. Fields ending in `_est`
  are estimates.
- `revoke_access`: turn a link off or remove someone.
- `create_space`, `add_to_space`: share several documents as one room.

## Layout

- `claude/`: Claude plugin (listed by `.claude-plugin/marketplace.json`).
- `openai/`: ChatGPT and Codex plugin. `scripts/zip-openai.sh` builds the upload.
- `grok/`: Grok Build plugin.
- `gemini-extension.json` and `GEMINI.md` at the root: Gemini CLI extension.
- `scripts/check.mjs`: checks that every JSON file parses and the skill copies match.

## Privacy Policy

Linkwoven's privacy policy is at https://linkwoven.com/legal/privacy. In short: the documents you
publish and the email addresses of people you invite are stored to provide the service and are
never used for advertising or sent to analytics tools; viewer activity is recorded so you can see
who viewed a document; you can delete documents and your account at any time. Questions:
support@linkwoven.com.

## License

MIT
