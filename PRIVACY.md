# Privacy policy — ONOMARK Name Check (Chrome extension)

_Last updated: 2026-12-24. Publisher: BE INGENIIS S.A.S. (ONOMARK). Contact: support@onomark.com_

## What the extension does

ONOMARK Name Check lets you check a brand or product name against the live
United States and Canadian trademark registers, using the ONOMARK API and
your own ONOMARK API key.

## Data the extension handles

- **Your ONOMARK API key.** Stored only in the extension's local storage in
  your browser (`chrome.storage.local`). It is never synced, never sent to
  any server other than the ONOMARK API gateway, and is removed when you
  clear it in the options page or uninstall the extension.
- **The names you check.** When you run a check — from the popup or from the
  right-click entry "Check this name with ONOMARK" — the name and your API
  key are sent over HTTPS to the ONOMARK API gateway
  (`nqnqpbusjrsartwjfznu.supabase.co`) so the check can be performed and
  billed to your ONOMARK account. This is the extension's single purpose.
- **Selected text.** Text you select is read only at the moment you click
  the right-click entry, and only to prefill the check. The extension does
  not read page content at any other time and has no content scripts.

## What the extension does not do

- No analytics, advertising or tracking of any kind.
- No browsing-history collection.
- No remote code: every script in the extension ships inside the package.
- No data is sold or shared with third parties. The only external
  communication is the check request described above.

## The ONOMARK API side

Checks performed through the API are processed by ONOMARK under its own
terms and privacy policy: https://onomark.com/terms/ and
https://onomark.com/privacy/. API usage is billed in credits to the account
that owns the key, as described at https://onomark.com/developers/.

## Contact

Questions about this policy: support@onomark.com
