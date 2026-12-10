#!/usr/bin/env node
/**
 * Автономный скрипт обновления telemetry.json на GitHub Pages (0 внешних npm-зависимостей).
 * Читает строгий белый список публичных репозиториев из telemetry-base.json —
 * приватные репозитории никогда не опрашиваются.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SITE_ROOT = path.resolve(__dirname, '..', '..');
const BASE_PATH = path.join(SITE_ROOT, 'telemetry-base.json');
const OUT_PATH = path.join(SITE_ROOT, 'telemetry.json');

if (!fs.existsSync(BASE_PATH)) {
  console.error('telemetry-base.json не найден:', BASE_PATH);
  process.exit(1);
}

const base = JSON.parse(fs.readFileSync(BASE_PATH, 'utf8'));
const previous = fs.existsSync(OUT_PATH)
  ? JSON.parse(fs.readFileSync(OUT_PATH, 'utf8'))
  : null;
const prevByRepo = new Map((previous?.repos || []).map((r) => [r.repo, r]));

const token = (process.env.GITHUB_TOKEN || '').trim();
const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'owl-builds-telemetry-cron',
  'X-GitHub-Api-Version': '2022-11-28'
};
if (token) {
  headers.Authorization = `Bearer ${token}`;
}

async function fetchRepoTelemetry(entry) {
  const prev = prevByRepo.get(entry.repo);
  let pushedAt = prev?.pushed_at ?? null;
  let ciStatus = prev?.ci_status ?? 'no_ci';
  let ciWorkflow = prev?.ci_workflow ?? null;
  let ciRunUrl = prev?.ci_run_url ?? null;
  let ciUpdatedAt = prev?.ci_updated_at ?? null;

  try {
    const repoRes = await fetch(
      `https://api.github.com/repos/${encodeURIComponent(entry.owner)}/${encodeURIComponent(entry.repo)}`,
      { headers, signal: AbortSignal.timeout(10000) }
    );
    if (repoRes.ok) {
      const repoData = await repoRes.json();
      if (repoData.private === true) {
        throw new Error(`Refusing to include private repo: ${entry.repo}`);
      }
      if (repoData.pushed_at) pushedAt = repoData.pushed_at;
    }
  } catch (err) {
    console.warn(`[warn] repo fetch ${entry.repo}: ${err.message}`);
  }

  try {
    const runsRes = await fetch(
      `https://api.github.com/repos/${encodeURIComponent(entry.owner)}/${encodeURIComponent(entry.repo)}/actions/runs?per_page=5&status=completed`,
      { headers, signal: AbortSignal.timeout(10000) }
    );
    if (runsRes.ok) {
      const runsData = await runsRes.json();
      const latest = runsData.workflow_runs?.[0];
      if (!latest || (runsData.total_count ?? 0) === 0) {
        ciStatus = 'no_ci';
        ciWorkflow = null;
        ciRunUrl = null;
        ciUpdatedAt = null;
      } else {
        if (latest.status === 'completed') {
          ciStatus = latest.conclusion === 'success' ? 'passing' : 'failing';
        } else if (latest.status === 'in_progress' || latest.status === 'queued') {
          ciStatus = 'running';
        } else {
          ciStatus = 'unknown';
        }
        ciWorkflow = latest.name ?? null;
        ciRunUrl = latest.html_url ?? null;
        ciUpdatedAt = latest.updated_at ?? null;
      }
    }
  } catch (err) {
    console.warn(`[warn] actions fetch ${entry.repo}: ${err.message}`);
  }

  return {
    ...entry,
    pushed_at: pushedAt,
    ci_status: ciStatus,
    ci_workflow: ciWorkflow,
    ci_run_url: ciRunUrl,
    ci_updated_at: ciUpdatedAt
  };
}

const repos = [];
for (const entry of base.repos) {
  repos.push(await fetchRepoTelemetry(entry));
}

const ciEnabled = repos.filter(
  (r) => r.ci_status === 'passing' || r.ci_status === 'failing' || r.ci_status === 'running'
);
const ciPassing = ciEnabled.filter((r) => r.ci_status === 'passing');
const ciLabel =
  ciEnabled.length > 0
    ? `CI: ${ciPassing.length}/${ciEnabled.length} passing`
    : 'CI: local verified';

let latestPushMs = 0;
let lastPublicPushAt = null;
for (const r of repos) {
  if (!r.pushed_at) continue;
  const ms = Date.parse(r.pushed_at);
  if (!Number.isNaN(ms) && ms > latestPushMs) {
    latestPushMs = ms;
    lastPublicPushAt = r.pushed_at;
  }
}

const nextBody = {
  schema_version: '1.0.0',
  owner: base.owner,
  source: 'github_actions_cron',
  audit: base.audit,
  summary: {
    ...base.totals,
    ci_enabled_repos: ciEnabled.length,
    ci_passing_repos: ciPassing.length,
    ci_label: ciLabel,
    last_public_push_at: lastPublicPushAt
  },
  repos
};

const stripUpdated = (obj) => {
  if (!obj) return null;
  const { updated_at: _ignored, source: _src, ...rest } = obj;
  return JSON.stringify(rest);
};

const forceWrite = process.argv.includes('--force') || !previous;
const changed = forceWrite || stripUpdated(previous) !== stripUpdated(nextBody);

if (!changed) {
  console.log('Telemetry data unchanged (skipping write).');
  process.exit(0);
}

const finalPayload = {
  ...nextBody,
  updated_at: new Date().toISOString()
};

fs.writeFileSync(OUT_PATH, `${JSON.stringify(finalPayload, null, 2)}\n`, 'utf8');
console.log(
  `Updated telemetry.json: ${finalPayload.summary.tests_total} tests, ${finalPayload.summary.ci_label}, last push ${finalPayload.summary.last_public_push_at}`
);
