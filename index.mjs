// Agnes community plugin: BrowserSkill.
//
// Registers the bundled `browser-skill` skill so the host agent can drive a real
// browser through the BrowserSkill `bsk` CLI (open, click, fill, extract,
// screenshot, download, upload, close) with session-scoped isolation, plus
// on-demand CLI and browser-extension setup guidance.

import { readFileSync } from 'node:fs'

const SKILL_PATH = new URL('./skills/browser-skill/SKILL.md', import.meta.url)

const SKILL_DESCRIPTION =
  'Drive a real Chrome, Edge, or Firefox browser through the BrowserSkill `bsk` CLI: open pages, click, fill forms, extract structured data, take screenshots, download and upload files, and record task video, with session-scoped isolation and on-demand CLI setup.'

export const main = {
  inject: ['skills'],
  apply(ctx) {
    const body = readFileSync(SKILL_PATH, 'utf8')
    ctx.skills.register({
      name: 'browser-skill',
      description: SKILL_DESCRIPTION,
      body,
    })
  },
}

export const name = 'browser-skill'
export const description = SKILL_DESCRIPTION
