---

name: publish
description: Share a document with Linkwoven. Use when the user asks to share, publish, send or host an HTML file, report, deck, dashboard, PDF, Markdown file or built site, especially privately or with specific people, or asks who viewed something they shared.
---

# Publishing with Linkwoven

Linkwoven turns a file into a link, controls who can open it and reports who did. Use the
`linkwoven` MCP tools. If they are not available, use the CLI: `npx -y linkwoven <command> --json`.

The hosted connector (`https://api.linkwoven.com/mcp`) cannot read files on this computer: pass the
document as `content`. If you can run commands and the document is a local file or folder, the CLI
(`npx -y linkwoven publish <path> --json`) uploads it directly.

## Rules

1. **Private by default.** Never make a link public unless the user asked for a public link in
   so many words. With named recipients, invite them. With no recipients, use verified email.
2. **Update, do not republish.** If the document was published before (the user mentions a link,
   or you published it earlier in this session), call `update_document` with that link or id.
   The URL and its permissions stay the same. Publishing again creates a second, unrelated link.
3. **Say what happened, plainly.** Give the link, who can open it, and what the user can do next.
   If the result contains a claim link, the document is public and temporary: tell the user it
   will be removed in 7 days unless they open the claim link.
4. **Estimates are estimates.** In `get_views`, any field ending in `_est` (time spent, country,
   device) is an estimate. Report it with "about" or "~". Opens, scroll depth and downloads are
   observed.
5. **Do not put secrets in documents.** A viewer can copy or screenshot anything they can see.

## Tools

| Tool               | Use it to                                                                                                      |
| ------------------ | -------------------------------------------------------------------------------------------------------------- |
| `publish_document` | Publish a file (`path`) or inline `content`. Optional `title`, `access`, `recipients`, `expires_in`, `notify`. |
| `update_document`  | Replace the content behind an existing link or id.                                                             |
| `share_document`   | Add a link for another audience, change access, invite or remove people.                                       |
| `list_documents`   | Find documents by title.                                                                                       |
| `get_views`        | See who viewed a document, when, and how far they read.                                                        |
| `revoke_access`    | Turn a link off or remove a recipient. Confirm with the user first.                                            |

## Making a document that renders well

Documents run in a locked-down sandbox on their own origin. To avoid surprises:

- Prefer **one self-contained HTML file**: inline CSS and JavaScript, images as `data:` URLs or
  files next to it. A folder with `index.html` and relative assets also works (pass the folder).
- **No network requests at runtime.** `fetch` to other sites, remote images, remote video and
  embedded iframes are blocked. Put the data in the file.
- Scripts and styles from `cdnjs.cloudflare.com`, `cdn.jsdelivr.net`, `unpkg.com`,
  `cdn.tailwindcss.com` and Google Fonts are allowed. Anything else is blocked.
- Links to other sites work: the viewer is asked before a new tab opens. Forms cannot submit
  anywhere. Popups are blocked.
- `localStorage` works but is empty on every visit. Do not rely on it to keep state.

## Without an API key

`publish_document` still works: the document is public, limited to 4 MB and removed after 7 days.
Access options, invitations and views need a key. Tell the user to create one in the dashboard
under Settings and run `npx linkwoven login --key <key>`; do not ask them to paste the key into
the chat.
