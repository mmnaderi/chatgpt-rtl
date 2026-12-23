import test from 'node:test';
import assert from 'node:assert/strict';
import { appBundleIsRunning, assertMacAppIsNotRunning } from '../bin/macos-process.js';

const bundle = '/Applications/ChatGPT.app';

test('detects an active process inside the selected macOS app bundle', () => {
    assert.equal(appBundleIsRunning([
        '/Applications/Other.app/Contents/MacOS/Other',
        '/Applications/ChatGPT.app/Contents/Frameworks/Codex.framework/Helpers/Renderer'
    ].join('\n'), bundle), true);
    assert.equal(appBundleIsRunning('/Applications/Other.app/Contents/MacOS/Other', bundle), false);
});

test('blocks a macOS patch operation while the target app is running', () => {
    assert.throws(() => assertMacAppIsNotRunning('/Applications/ChatGPT.app/Contents/Resources/app.asar', {
        platform: 'darwin',
        getAppBundle: () => bundle,
        listProcesses: () => '/Applications/ChatGPT.app/Contents/MacOS/ChatGPT'
    }), /Please quit ChatGPT/);
});

test('does not inspect processes outside macOS', () => {
    assert.doesNotThrow(() => assertMacAppIsNotRunning('/any/app.asar', {
        platform: 'linux',
        listProcesses: () => {
            throw new Error('must not run');
        }
    }));
});
