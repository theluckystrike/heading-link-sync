# Heading Link Sync

Heading Link Sync updates heading wikilinks when you retype a heading. Change `## Milestones` to `## Roadmap`, then leave the line. Links such as `[[Project Plan#Milestones]]` become `[[Project Plan#Roadmap]]`.

Core rename commands use a dialog. Retyped headings leave broken links.

## Quick start

Paste this:

```markdown
## Milestones

See [[#Milestones]].
```

Change `## Milestones` to `## Roadmap`, then leave the line. Links such as `[[Project Plan#Milestones]]` become `[[Project Plan#Roadmap]]`.

## Features

<img src="https://raw.githubusercontent.com/theluckystrike/heading-link-sync/HEAD/docs/heading-link-sync.gif" alt="Typing a new heading text, then a meeting note that shows the updated link" width="720">

### Rename a heading by typing

<img src="https://raw.githubusercontent.com/theluckystrike/heading-link-sync/HEAD/docs/rename-notice.png" alt="The plan note after a heading edit, with the notice Updated 36 links in 31 notes and an Undo button" width="720">

Leave the heading line or stop typing for 1.5 seconds. The plugin updates the links and shows a count with an Undo button.

Open linking notes use their editor text, so unsaved typing stays in place.

Undo restores changed links. If a link is no longer certain, Undo leaves that note alone and reports it. The command "Undo the last link update" does the same.

### Wikilink forms that follow

<img src="https://raw.githubusercontent.com/theluckystrike/heading-link-sync/HEAD/docs/linked-note.png" alt="A meeting note where an alias link, an embed and a property link now point to the new heading" width="720">

These forms are updated in the free version.

- `[[Note#Heading]]` and `[[Note#Heading|alias]]`, where the alias stays as it is
- embeds such as `![[Note#Heading]]`
- `[[#Heading]]` inside the same note
- nested paths such as `[[Note#Milestones#Phase 1]]`
- wikilinks in properties, such as `related: "[[Note#Heading]]"`

Links in tables keep their escaped pipe. Links in fenced code, inline code and math blocks do not change. The plugin compares heading text the same way as the app: case and special characters such as `:` or `?` do not matter.

### Reference counts in the editor

<img src="https://raw.githubusercontent.com/theluckystrike/heading-link-sync/HEAD/docs/reference-counts.png" alt="A note with link counts beside its headings and block IDs" width="720">

A number beside a heading or block ID shows how many links point to it. The count includes wikilinks, Markdown links, embeds, property links and links inside the same note. Counts are per link. Unreferenced text has no number.

Counts refresh after Obsidian indexes edits, renames or deletions. A nested path counts for its last heading, and a plain link to a duplicate heading counts for the first match. Broken subpaths and excluded folders do not count. All counts are free.

Select a count to open its source list (up to 500 links from the current index) and jump to any source note. You can also run "Show links to this heading or block" from the keyboard, or run "Toggle reference counts in the editor" to hide or restore the counts without opening Settings.

<img src="https://raw.githubusercontent.com/theluckystrike/heading-link-sync/HEAD/docs/reference-list.png" alt="A list of source notes for a heading reference count" width="720">

### Ask first

<img src="https://raw.githubusercontent.com/theluckystrike/heading-link-sync/HEAD/docs/ask-first.png" alt="A dialog that asks Update links? with the old and new heading and the count of links and notes" width="720">

Set "When a heading changes" to "Ask first" if you want to confirm each update. The dialog names the old and new heading and the number of links and notes. Skip leaves the notes as they are.

### Markdown links (Pro)

<img src="https://raw.githubusercontent.com/theluckystrike/heading-link-sync/HEAD/docs/markdown-links.png" alt="A note with Markdown links whose heading part now reads Roadmap with %20 for the spaces" width="720">

Pro also updates `[text](Note.md#Heading)` links. It writes spaces as `%20`, as the app does when it makes a Markdown link. Links in angle brackets keep raw spaces, and fully encoded links stay fully encoded. Without Pro, the notice tells you how many Markdown links it did not change.

### Block IDs (Pro)

<img src="https://raw.githubusercontent.com/theluckystrike/heading-link-sync/HEAD/docs/block-ids.png" alt="A status report where the link to a block now uses the new block ID costs" width="720">

Edit a `^block-id` at the end of a paragraph or under a table, and Pro updates the `[[Note#^block-id]]` links and embeds to it. Block IDs match in any letter case, as in the app.

### Preview the changes (Pro)

<img src="https://raw.githubusercontent.com/theluckystrike/heading-link-sync/HEAD/docs/preview.png" alt="A review dialog that lists each note and line with the old link crossed out, the new link, and a check box" width="720">

With Pro, "Ask first" lists the changes: the note, the line, the old link and the new link. Clear a check box to keep one link as it is, then select "Apply selected".

The list shows the first 500 changes. If there are more, a line above the buttons counts the links that are not shown, and "Apply selected" changes them too.

### Broken heading link report (Pro)

<img src="https://raw.githubusercontent.com/theluckystrike/heading-link-sync/HEAD/docs/broken-links.png" alt="A report of broken heading and block links, each with the closest heading and a Fix button" width="720">

The command "Find broken heading and block links" lists links whose note exists but whose heading or block ID does not. It shows up to 500. For each one it suggests the closest heading or block ID in that note. Select Preview to inspect the exact link before and after, then select Fix for one link, Apply selected for checked links, or "Fix all with a suggestion" for the listed links. You can undo applied fixes with "Undo the last link update".

## Install

Open Settings, Community plugins, Browse. Search for "Heading Link Sync". Select Install, then Enable.

To install by hand, download `main.js`, `manifest.json` and `styles.css` from the latest release. Put them in `<vault>/.obsidian/plugins/heading-link-sync/`. Reload the list of community plugins, then turn on Heading Link Sync.

It needs Obsidian 1.13.4 or newer. It was tested on desktop with Obsidian 1.13.4 and 1.14.4.

## Usage

1. Turn on the plugin.
2. Open a note that other notes link to, and type over the text of one of its headings.
3. Move the cursor to another line, or stop typing for a moment.

The plugin acts on edits that you make in the editor. It ignores sync and git changes, unless you typed in that note in the last 5 seconds. A change of letter case alone is not a rename, because the links still work.

## Pro

Follow these steps to enable Pro.

1. Sponsor theluckystrike on GitHub Sponsors for [$29 once (lifetime)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time) or [$9/mo monthly (cancel anytime)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring).
2. Open the settings of Heading Link Sync and select "Sign in with GitHub".
3. Paste the code at github.com/login/device and approve.

## Settings

After a minor or major update, this plugin opens one What's new tab in the background. The tab and settings card suggest other NoteMods plugins and Zovo Chat and link to notemods.com for feedback ([privacy](https://notemods.com/privacy/)). The tab sends no data. Turn the tab off in Settings.

<img src="https://raw.githubusercontent.com/theluckystrike/heading-link-sync/HEAD/docs/settings.png" alt="Settings with the Pro section, the reference count switch, the update mode, the pause and excluded folders" width="720">

| Setting | Default | Allowed values |
| --- | --- | --- |
| Show reference counts | On | On or off |
| When a heading changes | Update links at once | Update links at once, or Ask first |
| Pause before an update | 1500 | 500 to 5000 milliseconds |
| Excluded folders | empty | One folder per line |
| Update Markdown links | On | On or off (Pro) |
| Update block ID links | On | On or off (Pro) |

Notes in an excluded folder are never changed, and heading edits in them do not update other notes.

## FAQ

### What if I stop typing in the middle of a word?

The links follow the half-typed text, then follow again when you finish. Raise the pause if this happens often.

### Does it change notes that do not link to the heading?

It reads the edited note and its linking notes, and writes only the changed part of each link.

## NoteMods Pro

One sponsorship activates Pro in this plugin and across every NoteMods plugin. After 150 licenses sold, the founding tier is closed. Pick [$29 once for lifetime Pro](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time) before the next tier moves to $49 and then $79, or start with [$9/mo monthly (cancel anytime)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring).

| Plan | Price | Included |
| --- | --- | --- |
| Free | $0 | Core features with no account required |
| NoteMods Pro lifetime | $29 once (next tier $49, then $79) | All Pro features in this plugin and every NoteMods plugin |
| NoteMods Pro monthly | $9/mo (cancel anytime) | All Pro features in this plugin and every NoteMods plugin |

Explore the [NoteMods starter vault](https://notemods.com/starter-vault/), browse [NoteMods tools](https://notemods.com/tools/), or use the [quick install guide](https://notemods.com/install-now/) to get set up in minutes.

## Payment, account and network

The core features are free. Pro features need a GitHub Sponsors sponsorship of theluckystrike: $9 a month or more, or $29 once. A total payment of $29 meets the payment requirement for Pro without further payment. Sign-in and the checks below still apply. Your notes stay readable and editable with or without Pro.

[One payment turns on Pro in every NoteMods plugin](https://notemods.com/pro/).

GitHub handles the payment. Sponsor at https://notemods.com/pro/go?p=heading-link-sync&s=readme. You need no account for the free features. Pro needs the GitHub account that sponsors.

Until you select "Sign in with GitHub" in the settings, Heading Link Sync makes no network requests. Sign in uses the GitHub device flow. Heading Link Sync sends its public client ID and the scope `read:user` to `https://github.com/login/device/code` and shows you a code. While you enter the code at https://github.com/login/device, it asks `https://github.com/login/oauth/access_token` every few seconds to check the sign-in status. The scope permits profile reads only. GitHub needs this access to show the sponsorship tier. It grants no repository scope and no write access.

After sign in, Heading Link Sync sends one query to `https://api.github.com/graphql`. It checks if the signed-in account sponsors theluckystrike. It asks for the tier and the total payment to theluckystrike. The plugin reuses a successful check for 7 days. Failed checks can retry after 6 hours. Select Refresh to request an earlier check. It sends no note content, file names or other vault data, and it has no telemetry.

After a successful check, Pro can work offline for up to 14 days. Sign out or a negative sponsorship answer turns Pro off. The plugin stores the GitHub token through the secret storage API of Obsidian. It does not put the token in its saved settings or its local sponsorship data. The local storage of this device keeps your GitHub login, the tier and the time of the last check. Sign out clears the token. You can also revoke the access in your GitHub settings, under Applications.

## Support

When you report a bug, include your Obsidian version, the old and new heading, and one link that did not update.

To build from source:

```
npm ci
npm run build
npm test
```

## License

MIT

## Community

Questions, bugs or plugin ideas? Talk to me and other Obsidian users in [Zovo Chat](https://t.me/+k2MM-BIc7SQ5OWM0) on Telegram. It has a topic for these plugins. You can also open an issue here.

## 30-second workflow quickstart

1. Enable Heading Link Sync in Community plugins, then open a note with incoming heading links (referenced headings display link counts).
2. Retype any heading directly in the editor, then move the cursor to another line or pause for 1.5 seconds.
3. Let Heading Link Sync update matching wikilinks, embeds, and property links across your vault, or select Undo in the notice to revert.

## Free and Pro comparison

| Feature | Free | NoteMods Pro ($29 once or $9 monthly) |
| --- | --- | --- |
| Core plugin workflow | Included | Included |
| Saved presets and Pro options | Limited | Included across all 278+ NoteMods plugins |
| Activation method | None needed | Instant GitHub sign-in with no license keys |
| Obsidian Starter Vaults | [35 free Starter Vaults](https://notemods.com/starter-vault/) | [35 free Starter Vaults](https://notemods.com/starter-vault/) |

- [Get lifetime Pro ($29 once)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time)
- [Start monthly Pro ($9/mo, cancel anytime)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring)
- [Try 60 free Obsidian browser tools](https://notemods.com/tools/)
- [Download 35 Obsidian Starter Vaults](https://notemods.com/starter-vault/)

## Need a custom Obsidian plugin for work

If your team needs a private plugin or a tailored workflow, [NoteMods Custom](https://notemods.com/custom/) offers a $199 tweak, a $999 sprint, or a $9,999 same-day dedicated build. For existing plugins, [NoteMods Pro](https://notemods.com/pro/) unlocks every Pro feature at $9/mo monthly or $29 lifetime.
