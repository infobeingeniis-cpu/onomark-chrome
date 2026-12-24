# ONOMARK Name Check — Chrome extension

Check a brand or product name against the live US and Canadian trademark
registers from your browser, powered by the [ONOMARK API](https://onomark.com/developers/).
Manifest V3, no remote code, no tracking.

## What it does

- **Popup:** type a name, pick the register (United States, Canada, or
  both) and get the verdict (conflict / high risk / review / clear), the
  closest matching trademarks and a plain-language explanation.
- **Right-click:** select a name on any page and choose
  "Check “…” with ONOMARK" — a result window runs the check for you.
- **Options page:** paste your ONOMARK API key (stored only in this
  browser) and test the connection (the test runs one email validation,
  billed at 1 credit).

Each name check is billed to your ONOMARK account in credits: 100 credits
per check for the first 500 checks in a month, then 75, then 50. New API
accounts get 25 free trial credits, valid 15 days, no card required. If a
check cannot be completed because a register source does not answer, the
charge is refunded in full.

The name search covers the United States and Canadian registers. It is a
screening tool, not legal advice. Full written reports, including a logo
comparison for the US and EU registers, are available at
[onomark.com](https://onomark.com).

## Permissions — and why

| Permission | Why |
| --- | --- |
| `storage` | Store your API key and the pending right-click query, locally in your browser. |
| `contextMenus` | Add the "Check this name with ONOMARK" right-click entry for selected text. |
| Host permission for `nqnqpbusjrsartwjfznu.supabase.co` only | Call the ONOMARK API gateway with your key. No other host is contacted. |

Single purpose: running ONOMARK trademark name checks with the user's own
API key. The extension does not collect or transmit personal data; see
[PRIVACY.md](PRIVACY.md).

## Install for development

1. Open `chrome://extensions`, enable "Developer mode".
2. "Load unpacked" and select this folder.

## Web Store listing copy (draft)

- **Name:** ONOMARK Name Check
- **Summary (132 chars):** Check a brand name against the live US & Canada trademark registers before you launch it. Verdict, matches and risk in plain language.
- **Category:** Productivity (or Developer Tools)
- **Detailed description:** use the text under "What it does" above, plus:
  "A check searches the live trademark registers covered by the ONOMARK API
  and returns a verdict, the closest matches and a plain-language
  explanation of the risk. It is a screening tool: it does not replace
  advice from a trademark attorney, and a clear verdict is not a guarantee
  that a name can be registered."

## Support

support@onomark.com — https://onomark.com/developers/
