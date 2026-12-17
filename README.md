# BrowserSkill for Agnes Harness

Lightweight Agnes Harness plugin for [BrowserSkill](https://github.com/Tencent/BrowserSkill).

It registers the canonical `browser-skill` agent skill, so the host agent drives a
real Chrome, Edge, or Firefox browser through the BrowserSkill `bsk` CLI
(`bsk open`, `bsk click`, `bsk fill`, `bsk sync`, `bsk extract`, `bsk screenshot`,
`bsk close`) with the same daemon and session-scoping model used by other agents.

## What it provides

- **`browser-skill` skill** — progressive-disclosure instructions for driving the
  browser: reading live pages, filling forms, structured extraction, screenshots,
  file download/upload, and session isolation.
- **On-demand setup guidance** — when `bsk` is missing or the browser extension is
  not connected, the skill tells the agent to run `bsk doctor`, ask you to install
  and enable the extension, then continue. The CLI is installed from
  <https://github.com/Tencent/BrowserSkill> without `sudo`.
- **Daemon guidance for restricted hosts** — on Windows GUI hosts that run inside
  a Job Object forbidding breakaway, the skill documents keeping
  `bsk daemon start --foreground` alive with `BSK_AUTO_START=0` for later commands.

## Requirements

- The `bsk` CLI on `PATH` (or in `~/.local/bin`).
- The BrowserSkill browser extension installed and enabled in the browser you
  want to drive.

## Usage

Ask the agent to open a page, for example:

```text
/browser-skill open https://example.com, summarize the page, and close the browser session.
```

## License

MIT — see [LICENSE](LICENSE). Original work by Tencent, packaged for Agnes Harness.
