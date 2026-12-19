import crypto from 'crypto';
import fs from 'fs';
import os from 'os';
import path from 'path';

function isProcessRunning(pid) {
    if (!Number.isInteger(pid) || pid <= 0) return false;
    try {
        process.kill(pid, 0);
        return true;
    } catch (error) {
        return error.code === 'EPERM';
    }
}

function readOwner(lockPath) {
    try {
        return JSON.parse(fs.readFileSync(path.join(lockPath, 'owner.json'), 'utf8'));
    } catch {
        return null;
    }
}

export function acquireOperationLock(targetPath, lockRoot = path.join(os.homedir(), '.codex-rtl', 'locks')) {
    const target = path.resolve(targetPath);
    const fingerprint = crypto.createHash('sha256').update(target).digest('hex').slice(0, 20);
    const lockPath = path.join(lockRoot, `operation-${fingerprint}.lock`);

    fs.mkdirSync(lockRoot, { recursive: true });
    for (let attempt = 0; attempt < 2; attempt++) {
        try {
            fs.mkdirSync(lockPath);
            fs.writeFileSync(path.join(lockPath, 'owner.json'), JSON.stringify({
                pid: process.pid,
                target,
                startedAt: new Date().toISOString()
            }));
            let released = false;
            return {
                lockPath,
                release() {
                    if (released) return;
                    released = true;
                    fs.rmSync(lockPath, { recursive: true, force: true });
                }
            };
        } catch (error) {
            if (error.code !== 'EEXIST') throw error;
            const owner = readOwner(lockPath);
            if (owner && isProcessRunning(owner.pid)) {
                throw new Error(`Another ChatGPT RTL operation is already running for this app (PID ${owner.pid}). Wait for it to finish or close that terminal before trying again.`);
            }
            fs.rmSync(lockPath, { recursive: true, force: true });
        }
    }
    throw new Error('Could not acquire the ChatGPT RTL operation lock.');
}
