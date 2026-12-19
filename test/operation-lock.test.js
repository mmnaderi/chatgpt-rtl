import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { acquireOperationLock } from '../bin/operation-lock.js';

function temporaryDirectory(t) {
    const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'codex-rtl-lock-test-'));
    t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
    return directory;
}

test('prevents a second operation for the same app until the first lock is released', t => {
    const root = temporaryDirectory(t);
    const target = path.join(root, 'ChatGPT.app', 'Contents', 'Resources', 'app.asar');
    const lockRoot = path.join(root, 'locks');
    const first = acquireOperationLock(target, lockRoot);

    assert.throws(
        () => acquireOperationLock(target, lockRoot),
        /Another ChatGPT RTL operation is already running.*PID/
    );

    first.release();
    const second = acquireOperationLock(target, lockRoot);
    second.release();
});

test('replaces a stale lock when its recorded process no longer exists', t => {
    const root = temporaryDirectory(t);
    const target = path.join(root, 'ChatGPT.app', 'Contents', 'Resources', 'app.asar');
    const lockRoot = path.join(root, 'locks');
    const first = acquireOperationLock(target, lockRoot);
    fs.writeFileSync(path.join(first.lockPath, 'owner.json'), JSON.stringify({ pid: 99999999 }));

    const replacement = acquireOperationLock(target, lockRoot);
    assert.notEqual(replacement.lockPath, '');
    replacement.release();
});
