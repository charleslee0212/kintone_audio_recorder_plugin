import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const DIST = 'src/dist';
const BUNDLES = ['desktop_bundle.js', 'config_bundle.js', 'mobile_bundle.js'];

const buildingQueue = new Set<string>();
const doneThisSession = new Set<string>();
let sessionTimer: ReturnType<typeof setTimeout> | null = null;
const fileTimers: Record<string, ReturnType<typeof setTimeout>> = {};
let sessionOpen = false;
let isPacking = false;

function tryPack() {
  if (sessionOpen) return;
  if (buildingQueue.size > 0) return;
  if (isPacking) return;

  isPacking = true;
  doneThisSession.clear();

  try {
    console.log('📦 All bundles ready, packing...');
    execSync(
      'kintone-plugin-packer --ppk private.ppk --out release/plugin.zip src',
      {
        stdio: 'inherit',
      },
    );
    console.log('✔ Plugin zipped successfully');
  } catch (e) {
    console.error('Packer failed', e);
  } finally {
    isPacking = false;
  }
}

fs.watch(DIST, (_, filename) => {
  if (!filename || !BUNDLES.includes(filename)) return;
  if (doneThisSession.has(filename)) return;

  // Session window — keep open for 3s after last bundle starts changing
  sessionOpen = true;
  if (sessionTimer) clearTimeout(sessionTimer);
  sessionTimer = setTimeout(() => {
    sessionOpen = false;
    tryPack();
  }, 3000); // 3s session window

  if (!buildingQueue.has(filename)) {
    buildingQueue.add(filename);
    console.log(
      `🔄 Building: ${filename} (queue: ${[...buildingQueue].join(', ')})`,
    );
  }

  if (fileTimers[filename]) clearTimeout(fileTimers[filename]);
  fileTimers[filename] = setTimeout(() => {
    buildingQueue.delete(filename);
    doneThisSession.add(filename);
    console.log(`✅ Done: ${filename} (remaining: ${buildingQueue.size})`);
    tryPack();
  }, 3000); // 3s settle time per file
});

console.log('👀 Watching src/dist for changes...');
