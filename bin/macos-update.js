import fs from 'fs';
import { execFileSync } from 'child_process';
import {
    assertOfficialMacAppBundle,
    getMacAppBundlePath,
    restoreMacBundleBackup
} from './macos-signing.js';

export function prepareMacUpdate({
    asarPath,
    backupPath,
    assertNotRunning,
    restoreBundle = restoreMacBundleBackup,
    assertOfficialBundle = assertOfficialMacAppBundle,
    launch = appBundle => execFileSync('/usr/bin/open', [appBundle], { stdio: 'ignore' })
}) {
    if (process.platform !== 'darwin') {
        throw new Error('--prepare-update is only available on macOS.');
    }
    if (!backupPath || !fs.existsSync(backupPath)) {
        throw new Error('No backup found. Apply the RTL patch once before preparing an official update.');
    }

    const appBundle = getMacAppBundlePath(asarPath);
    if (!appBundle) throw new Error('The selected ASAR is not inside a macOS app bundle.');

    assertNotRunning(asarPath);

    // A macOS update must start from the publisher-signed app. Do not fall back
    // to restoring only app.asar: that would leave the ad-hoc bundle signature.
    if (!restoreBundle(asarPath, backupPath)) {
        throw new Error('The complete macOS signature backup is unavailable. Reinstall the official app.');
    }

    // Sparkle compares the installed app's designated requirement to the update.
    // Verification must succeed before opening the app for its official updater.
    assertOfficialBundle(appBundle);
    launch(appBundle);
    return appBundle;
}
