import { execFileSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import { getMacAppBundlePath } from './macos-signing.js';

export function appBundleIsRunning(processList, appBundle) {
    const contentsPath = `${path.resolve(appBundle, 'Contents')}${path.sep}`;
    return String(processList)
        .split(/\r?\n/)
        .some(line => line.includes(contentsPath));
}

export function assertMacAppIsNotRunning(asarPath, {
    platform = os.platform(),
    getAppBundle = getMacAppBundlePath,
    listProcesses = () => execFileSync('/bin/ps', ['-axo', 'command='], { encoding: 'utf8' })
} = {}) {
    if (platform !== 'darwin') return;
    const appBundle = getAppBundle(asarPath);
    if (!appBundle) return;

    if (appBundleIsRunning(listProcesses(), appBundle)) {
        throw new Error(`Please quit ${path.basename(appBundle, '.app')} before patching or restoring it.`);
    }
}
