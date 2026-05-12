#!/usr/bin/env node

// Fails CI when a PR adds a new node or credential under packages/nodes-base
// without at least one accompanying *.test.ts file. Only newly added files
// are checked — existing untested nodes are not flagged.

import { execSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const REPO_ROOT = execSync('git rev-parse --show-toplevel', { encoding: 'utf8' }).trim();
const BASE_REF = process.env.BASE_REF || process.env.GITHUB_BASE_REF || 'master';

function getAddedFiles() {
	const candidates = [`origin/${BASE_REF}...HEAD`, `${BASE_REF}...HEAD`];
	for (const range of candidates) {
		try {
			const out = execSync(`git diff --diff-filter=A --name-only ${range}`, {
				encoding: 'utf8',
				cwd: REPO_ROOT,
				stdio: ['ignore', 'pipe', 'ignore'],
			});
			return out.split('\n').filter(Boolean);
		} catch {
			// try next form
		}
	}
	throw new Error(
		`Could not compute diff against base "${BASE_REF}". ` +
			'Set BASE_REF to a reachable ref, or ensure origin/<base> is fetched.',
	);
}

function findTestFiles(dir) {
	const results = [];
	if (!existsSync(dir)) return results;
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		if (entry.isDirectory()) {
			if (entry.name === 'node_modules' || entry.name === 'dist') continue;
			results.push(...findTestFiles(join(dir, entry.name)));
		} else if (entry.isFile() && entry.name.endsWith('.test.ts')) {
			results.push(join(dir, entry.name));
		}
	}
	return results;
}

const NODE_RE = /^packages\/nodes-base\/nodes\/([^/]+)\/.*\.node\.ts$/;
const CRED_RE = /^packages\/nodes-base\/credentials\/([^/]+)\.credentials\.ts$/;

const added = getAddedFiles();
const violations = [];
const seenNodes = new Set();
const seenCreds = new Set();

for (const file of added) {
	const nodeMatch = file.match(NODE_RE);
	if (nodeMatch) {
		const nodeName = nodeMatch[1];
		if (seenNodes.has(nodeName)) continue;
		seenNodes.add(nodeName);
		const nodeDir = join(REPO_ROOT, 'packages/nodes-base/nodes', nodeName);
		if (findTestFiles(nodeDir).length === 0) {
			violations.push({
				kind: 'node',
				name: nodeName,
				file,
				hint: `add at least one *.test.ts under packages/nodes-base/nodes/${nodeName}/ (e.g. packages/nodes-base/nodes/${nodeName}/test/${nodeName}.node.test.ts)`,
			});
		}
		continue;
	}
	const credMatch = file.match(CRED_RE);
	if (credMatch) {
		const credName = credMatch[1];
		if (seenCreds.has(credName)) continue;
		seenCreds.add(credName);
		const credsDir = join(REPO_ROOT, 'packages/nodes-base/credentials');
		const matchingTests = findTestFiles(credsDir).filter((p) => p.includes(credName));
		if (matchingTests.length === 0) {
			violations.push({
				kind: 'credential',
				name: credName,
				file,
				hint: `add packages/nodes-base/credentials/test/${credName}.credentials.test.ts (or any *.test.ts whose filename contains "${credName}")`,
			});
		}
	}
}

if (violations.length === 0) {
	const total = seenNodes.size + seenCreds.size;
	if (total === 0) {
		console.log('No new nodes or credentials in this PR. Nothing to check.');
	} else {
		console.log(
			`OK: ${seenNodes.size} new node(s) and ${seenCreds.size} new credential(s) all ship with at least one test.`,
		);
	}
	process.exit(0);
}

console.error('');
console.error('New nodes or credentials were added without an accompanying test:');
console.error('');
for (const v of violations) {
	console.error(`  - [${v.kind}] ${v.name}`);
	console.error(`      added: ${v.file}`);
	console.error(`      fix:   ${v.hint}`);
	console.error('');
}
console.error(
	'Every new file matching packages/nodes-base/nodes/**/*.node.ts or',
);
console.error(
	'packages/nodes-base/credentials/*.credentials.ts must ship with at least one *.test.ts.',
);
console.error(
	'See packages/nodes-base/nodes/If/test/ for a minimal example.',
);
process.exit(1);
