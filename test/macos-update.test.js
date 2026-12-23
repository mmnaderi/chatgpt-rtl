import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { prepareMacUpdate } from '../bin/macos-update.js';

function fixture(t) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'codex-rtl-update-test-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const asarPath = path.join(root, 'ChatGPT.app', 'Contents', 'Resources', 'app.asar');
    const backupPath = path.join(root, 'backups', 'app.asar');
    fs.mkdirSync(path.dirname(asarPath), { recursive: true });
    fs.mkdirSync(path.dirname(backupPath), { recursive: true });
    fs.writeFileSync(
        path.join(root, 'ChatGPT.app', 'Contents', 'Info.plist'),
        '<?xml version="1.0"?><plist version="1.0"><dict><key>CFBundlePackageType</key><string>APPL</string></dict></plist>'
    );
    fs.writeFileSync(asarPath, 'patched');
    fs.writeFileSync(backupPath, 'official');
    return { asarPath, backupPath, appBundle: path.join(root, 'ChatGPT.app') };
}

const macOnly = { skip: process.platform !== 'darwin' };

test('prepares a macOS app for its official updater only after restore and signature verification', macOnly, t => {
    const { asarPath, backupPath, appBundle } = fixture(t);
    const calls = [];

    const result = prepareMacUpdate({
        asarPath,
        backupPath,
        assertNotRunning: path => calls.push(['not-running', path]),
        restoreBundle: (asar, backup) => {
            calls.push(['restore', asar, backup]);
            return true;
        },
        assertOfficialBundle: app => calls.push(['verify', app]),
        launch: app => calls.push(['launch', app])
    });

    assert.equal(result, appBundle);
    assert.deepEqual(calls.map(([step]) => step), ['not-running', 'restore', 'verify', 'launch']);
});

test('refuses to prepare an update without an existing backup', macOnly, t => {
    const { asarPath, backupPath } = fixture(t);
    fs.rmSync(backupPath);
    assert.throws(
        () => prepareMacUpdate({ asarPath, backupPath, assertNotRunning: () => assert.fail('must not inspect processes') }),
        /No backup found/
    );
});

test('does not restore or launch while the app is running', macOnly, t => {
    const { asarPath, backupPath } = fixture(t);
    assert.throws(
        () => prepareMacUpdate({
            asarPath,
            backupPath,
            assertNotRunning: () => { throw new Error('Please quit ChatGPT before patching or restoring it.'); },
            restoreBundle: () => assert.fail('must not restore'),
            launch: () => assert.fail('must not launch')
        }),
        /Please quit ChatGPT/
    );
});

test('does not verify or launch when the complete signature backup is unavailable', macOnly, t => {
    const { asarPath, backupPath } = fixture(t);
    assert.throws(
        () => prepareMacUpdate({
            asarPath,
            backupPath,
            assertNotRunning: () => {},
            restoreBundle: () => false,
            assertOfficialBundle: () => assert.fail('must not verify'),
            launch: () => assert.fail('must not launch')
        }),
        /complete macOS signature backup is unavailable/
    );
});

test('does not launch if official signature verification fails', macOnly, t => {
    const { asarPath, backupPath } = fixture(t);
    assert.throws(
        () => prepareMacUpdate({
            asarPath,
            backupPath,
            assertNotRunning: () => {},
            restoreBundle: () => true,
            assertOfficialBundle: () => { throw new Error('official signature verification failed'); },
            launch: () => assert.fail('must not launch')
        }),
        /official signature verification failed/
    );
});
