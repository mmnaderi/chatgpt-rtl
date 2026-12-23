import fs from 'node:fs';
import os from 'node:os';
import * as asar from '@electron/asar';
import { getBackupPath, readArchiveManifest } from './asar-utils.js';

export const PATCH_START_MARKER = '/* CODEX RTL PATCH START */';
const PATCH_METADATA_RE = /\/\* CODEX RTL PATCH METADATA (\{[^\r\n]*\}) \*\//;

export function readPatchMetadata(entrySource) {
    if (typeof entrySource !== 'string' || !entrySource.includes(PATCH_START_MARKER)) {
        return { patched: false, patchVersion: null };
    }

    const rawMetadata = entrySource.match(PATCH_METADATA_RE)?.[1];
    if (!rawMetadata) return { patched: true, patchVersion: null };
    try {
        const metadata = JSON.parse(rawMetadata);
        return {
            patched: true,
            patchVersion: typeof metadata.version === 'string' ? metadata.version : null
        };
    } catch {
        return { patched: true, patchVersion: null };
    }
}

export function inspectPatchStatus(asarPath, {
    homeDir = os.homedir(),
    exists = fs.existsSync,
    readManifest = readArchiveManifest,
    readEntry = (archivePath, entryPath) => asar.extractFile(archivePath, entryPath).toString('utf8')
} = {}) {
    const manifest = readManifest(asarPath);
    if (typeof manifest.main !== 'string' || manifest.main.trim() === '') {
        throw new Error('ASAR package.json does not define a valid main entry point.');
    }
    const patch = readPatchMetadata(readEntry(asarPath, manifest.main));
    const backupPath = getBackupPath(asarPath, manifest, homeDir);
    return {
        manifest,
        backupPath,
        backupExists: exists(backupPath),
        ...patch
    };
}

export function needsReapply(patchVersion, toolVersion) {
    return !patchVersion || patchVersion !== toolVersion;
}
