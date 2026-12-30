import { spawn } from 'node:child_process';
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const jobs = ['dev:server', 'dev:client'].map(script =>
  spawn(npm, ['run', script], { stdio: 'inherit', shell: process.platform === 'win32' })
);
const shutdown = () => jobs.forEach(child => { if (!child.killed) child.kill(); });
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
jobs.forEach(child => child.on('exit', code => { if (code) { shutdown(); process.exitCode = code; } }));
