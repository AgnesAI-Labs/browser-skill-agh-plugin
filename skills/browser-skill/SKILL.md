---
name: browser-skill
description: Drive a real Chrome, Edge, or Firefox browser through the BrowserSkill `bsk` CLI — open pages, click, fill forms, extract structured data, take screenshots, download and upload files, and record task video, with session-scoped isolation.
---

# BrowserSkill

BrowserSkill gives you a real, user-visible browser through the `bsk` command line
tool. Use it whenever a task needs a live page: reading content behind a login,
filling forms, verifying a deployment, or capturing screenshots.

## Check the CLI first

```sh
bsk --version
bsk doctor
```

- Missing `bsk`: tell the user to install the CLI from
  <https://github.com/Tencent/BrowserSkill> (never with `sudo`), then re-run
  `bsk doctor`.
- `bsk doctor` reports `extension connected` failure: ask the user to install and
  enable the browser extension, then re-run `bsk doctor` before continuing.
- CLI older than the browser extension: run `bsk update -y` and restart the
  daemon with `bsk daemon restart`.

## Core commands

```sh
bsk open https://example.com          # open a page, returns a page handle
bsk sync                              # refresh the current page snapshot
bsk click <ref>                       # click an element from the snapshot
bsk fill <ref> "value"                # fill an input from the snapshot
bsk extract --schema schema.json      # structured extraction from the page
bsk screenshot --full-page out.png    # capture a screenshot
bsk download <ref>                    # download a file the page offers
bsk upload <ref> ./local-file.pdf     # upload a local file
bsk close                             # close the session's browser
```

Always call `bsk sync` after an action that changes the page before using element
references from a previous snapshot; references are only valid for the snapshot
that produced them.

## Sessions

The daemon scopes browser state per session automatically. Inside Agnes Harness,
concurrent conversations and subagents stay isolated without manual `--session`
flags; pass `--session <id>` only when you deliberately want to share a browser
across calls.

## Hosts that cannot detach a daemon

On Windows GUI hosts running inside a Job Object that forbids breakaway, `bsk`'s
automatic daemon start fails with `os error 5`. Keep a foreground daemon alive
from the host's managed background task instead:

```sh
bsk daemon start --foreground
```

Launch it without a visible console window (for example `child_process.spawn`
with `windowsHide: true`), verify it from a separate call, then set
`BSK_AUTO_START=0` for later `bsk` commands so they reuse it rather than trying
to start their own. Never use `Start-Process`, `cmd /c start`, WMI, or a
Scheduled Task: those flash a console, and closing it kills the daemon together
with every active browser session.

## Rules

- Drive the browser only through `bsk`; never guess page content you did not read.
- Prefer one page per session and `bsk close` when the task ends.
- Report the exact `bsk` error text when a command fails instead of inventing
  success, and surface extension-install prompts to the user rather than
  retrying in a loop.
- Never put credentials into a page or command line unless the user supplied them
  for that purpose.
