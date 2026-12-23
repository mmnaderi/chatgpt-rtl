import assert from 'node:assert/strict';
import test from 'node:test';
import { inspectPatchStatus, needsReapply, readPatchMetadata } from '../bin/patch-status.js';

test('reads patch metadata and identifies legacy patches without a version', () => {
    assert.deepEqual(readPatchMetadata('const a = 1;'), { patched: false, patchVersion: null });
    assert.deepEqual(
        readPatchMetadata('/* CODEX RTL PATCH START */\n/* CODEX RTL PATCH METADATA {"version":"1.8.5"} */'),
        { patched: true, patchVersion: '1.8.5' }
    );
    assert.deepEqual(
        readPatchMetadata('/* CODEX RTL PATCH START */\n/* CODEX RTL PATCH METADATA not-json */'),
        { patched: true, patchVersion: null }
    );
});

test('reports installed patch state, versioned backup path and reapply recommendation', () => {
    const manifest = {
        name: 'openai-codex-electron',
        version: '26.1218.42203',
        codexBuildNumber: '45005',
        codexAppBrand: 'codex',
        main: '.vite/build/early-bootstrap.js'
    };
    const inspected = inspectPatchStatus('/Applications/ChatGPT.app/Contents/Resources/app.asar', {
        homeDir: '/Users/tester',
        exists: candidate => candidate.endsWith('/26.1218.42203-45005/app.asar'),
        readManifest: () => manifest,
        readEntry: () => '/* CODEX RTL PATCH START */\n/* CODEX RTL PATCH METADATA {"version":"1.8.4"} */'
    });

    assert.equal(inspected.patched, true);
    assert.equal(inspected.patchVersion, '1.8.4');
    assert.equal(inspected.backupExists, true);
    assert.equal(
        inspected.backupPath,
        '/Users/tester/.codex-rtl/backups/openai-codex-electron-codex/26.1218.42203-45005/app.asar'
    );
    assert.equal(needsReapply(inspected.patchVersion, '1.8.5'), true);
    assert.equal(needsReapply('1.8.5', '1.8.5'), false);
    assert.equal(needsReapply(null, '1.8.5'), true);
});
