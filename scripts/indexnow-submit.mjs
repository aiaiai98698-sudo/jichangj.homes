#!/usr/bin/env node
/**
 * IndexNow change submission helper (defaults strictly to --dry-run).
 * Never submits externally unless --execute AND INDEXNOW_KEY env are explicitly provided.
 */
import fs from 'node:fs'
import path from 'node:path'

const args = new Set(process.argv.slice(2))
const isExecute = args.has('--execute') && !args.has('--dry-run')
const key = process.env.INDEXNOW_KEY || ''
const host = 'jichangj.homes'

const urlIdx = process.argv.indexOf('--urls')
const urlArg = urlIdx !== -1 ? process.argv[urlIdx + 1] : ''
const urlList = urlArg
  ? urlArg.split(',').map((u) => u.trim()).filter((u) => u.startsWith(`https://${host}/`))
  : [`https://${host}/`, `https://${host}/brands/guangsuyun/`]

const payload = {
  host,
  key: key ? '***CONFIGURED***' : '<REQUIRED_ENV_INDEXNOW_KEY>',
  keyLocation: `https://${host}/${key || '<INDEXNOW_KEY>'}.txt`,
  urlList,
}

if (!isExecute) {
  console.log('[DRY-RUN] IndexNow payload preview (no external network call made):')
  console.log(JSON.stringify(payload, null, 2))
  process.exit(0)
}

if (!key) {
  console.error('Error: INDEXNOW_KEY environment variable is required when --execute is set.')
  process.exit(1)
}

const resp = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ ...payload, key }),
})
console.log('IndexNow HTTP status:', resp.status)
