const { cpSync, existsSync, mkdirSync } = require('fs');
const { resolve } = require('path');

const root = resolve(__dirname, '..');
const srcStatic = resolve(root, '.next', 'static');
const srcPublic = resolve(root, 'public');
const standaloneDir = resolve(root, '.next', 'standalone');
const targetStatic = resolve(standaloneDir, '.next', 'static');

if (!existsSync(srcStatic)) {
  throw new Error('Source directory .next/static not found. Run next build first.');
}

if (!existsSync(srcPublic)) {
  throw new Error('Source directory public not found.');
}

mkdirSync(targetStatic, { recursive: true });
cpSync(srcStatic, targetStatic, { recursive: true });
cpSync(srcPublic, standaloneDir, { recursive: true });

console.log('Copied .next/static and public into .next/standalone successfully.');
