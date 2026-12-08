import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';

const repository = 'AM0-Devs/am0-devs-site';
const api = new URL(`https://api.github.com/repos/${repository}/`);
const published = new URL('https://am0-devs.github.io/am0-devs-site/');
const root = new URL('../', import.meta.url);
const recordsFile = 'scripts/policy-approvals.json';
const reviewers = new Set(['ahmet-asan', 'egehankara', 'mehmetakifugur', 'omerkyy', 'youzwf']);

const local = (path) => readFile(new URL(path, root));
const json = async (path) => JSON.parse(await local(path));
const sha256 = (contents) => createHash('sha256').update(contents).digest('hex');

function ensure(condition, message) {
  if (!condition) throw new Error(message);
}

async function fingerprint(paths, read, requireReady = false) {
  const files = await Promise.all(paths.map(async (path) => {
    const contents = await read(path);
    if (requireReady) {
      const draft = contents.toString().match(/<meta\b[^>]*\bnoindex\b[^>]*>/i);
      ensure(!draft, `Draft or noindex policy cannot be approved: ${path}.`);
    }
    return [path, sha256(contents)];
  }));
  return sha256(JSON.stringify(files));
}

async function get(path, raw = false) {
  const accept = raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json';
  const request = (headers) => fetch(new URL(path, api), {
    headers,
    redirect: 'error',
    signal: AbortSignal.timeout(15000),
  });
  const token = process.env.GH_TOKEN;
  let response = token ? await request({ accept, authorization: `Bearer ${token}` }) : await request({ accept });
  if (token && [401, 403].includes(response.status)) {
    // The calling private repository's workflow token may be scoped to that repository.
    // All review metadata read here belongs to one fixed, public repository.
    await response.body?.cancel();
    response = await request({ accept });
  }
  ensure(response.ok, `GitHub API could not verify approval (${response.status}): ${path}.`);
  return raw ? response.text() : response.json();
}

async function requireReviewedRecord(app, { digest, pullRequest }) {
  const pull = await get(`pulls/${pullRequest}`);
  ensure(pull.merged && pull.base.repo.full_name.toLowerCase() === repository.toLowerCase() && pull.base.ref === 'main',
    `Approval PR #${pullRequest} must be merged into ${repository}/main.`);

  const reviewed = JSON.parse(await get(`contents/website/${recordsFile}?ref=${pull.head.sha}`, true));
  ensure(reviewed[app]?.digest === digest && reviewed[app]?.pullRequest === pullRequest,
    `Approval PR #${pullRequest} did not contain the exact recorded approval for ${app}.`);

  const decisive = new Map();
  for (let page = 1; ; page += 1) {
    const reviews = await get(`pulls/${pullRequest}/reviews?per_page=100&page=${page}`);
    for (const review of reviews) {
      if (['APPROVED', 'CHANGES_REQUESTED', 'DISMISSED'].includes(review.state) && review.user?.login) {
        decisive.set(review.user.login.toLowerCase(), review);
      }
    }
    if (reviews.length < 100) break;
  }
  const author = pull.user.login.toLowerCase();
  ensure([...decisive].some(([login, review]) => reviewers.has(login) && login !== author &&
    review.state === 'APPROVED' && review.commit_id === pull.head.sha &&
    Date.parse(review.submitted_at) <= Date.parse(pull.merged_at)),
  `Approval PR #${pullRequest} needs an independent policy review on its final revision before merge.`);
}

async function main() {
  const [command, app, ...extra] = process.argv.slice(2);
  ensure(extra.length === 0 && (command === 'validate' && app === undefined ||
    ['digest', 'release'].includes(command) && app !== undefined),
  'Usage: node scripts/policy-approval.mjs validate | digest <app-id> | release <app-id>');
  const apps = await json('scripts/policy-apps.json');
  const records = await json(recordsFile);
  const map = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
  ensure(map(apps) && Object.keys(apps).length > 0, 'No policy bundles are configured.');
  ensure(map(records), 'Approval records must be a JSON object.');

  if (command !== 'validate') ensure(Object.hasOwn(apps, app), `No policy bundle is configured for ${app}.`);
  const bundleIds = command === 'validate' ? Object.keys(apps) : [app];
  for (const id of bundleIds) {
    const paths = apps[id];
    ensure(/^[a-z][a-z0-9-]+$/.test(id) && Array.isArray(paths) && paths.length > 0,
      `Invalid policy bundle for ${id}.`);
    ensure(new Set(paths).size === paths.length &&
      paths.every((path) => /^[a-z0-9-]+\/[a-z0-9.-]+\.html$/.test(path)), `Invalid policy paths for ${id}.`);
    await Promise.all(paths.map(local));
  }
  if (command === 'digest') {
    console.log(await fingerprint(apps[app], local, true));
    return;
  }

  const approvalIds = command === 'validate' ? Object.keys(records) : [app];
  for (const id of approvalIds) {
    ensure(Object.hasOwn(records, id), `Release blocked: ${id} has no approved policy record.`);
    const record = records[id];
    ensure(Object.hasOwn(apps, id) && record && /^[a-f0-9]{64}$/.test(record.digest) &&
      Number.isSafeInteger(record.pullRequest) && record.pullRequest > 0, `Invalid approval record for ${id}.`);
    const digest = await fingerprint(apps[id], local, true);
    ensure(record.digest === digest, `The policy bundle for ${id} changed. Remove the record or obtain a new review.`);
  }

  if (command === 'validate') {
    console.log(`Policy bundles validated: ${bundleIds.length}. Approval records validated: ${approvalIds.length}.`);
    return;
  }
  const record = records[app];
  await requireReviewedRecord(app, record);
  const digest = await fingerprint(apps[app], async (path) => {
    const url = new URL(path, published);
    url.searchParams.set('policy-revision', record.digest);
    const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(15000) });
    ensure(response.ok && response.headers.get('content-type')?.includes('text/html'),
      `Published policy unavailable (${response.status}): ${path}.`);
    return Buffer.from(await response.arrayBuffer());
  }, true);
  ensure(digest === record.digest, `Release blocked: published policies for ${app} do not match the approved revision.`);
  console.log(`Release policy verified for ${app}: ${digest}.`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
