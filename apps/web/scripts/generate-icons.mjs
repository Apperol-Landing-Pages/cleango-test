import {
  mkdir,
  readFile,
  readdir,
  rename,
  rm,
  writeFile,
} from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { compileIcon } from './icon-pipeline.mjs';

const sourceDirectory = new URL('../src/assets/icons/', import.meta.url);
const outputDirectory = new URL('../src/icons/generated/', import.meta.url);
const files = (await readdir(sourceDirectory))
  .filter((file) => file.endsWith('.svg'))
  .sort();
const output = new Map();
for (const file of files) {
  if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*\.svg$/.test(file))
    throw new Error(`Invalid icon filename: ${file}`);
  const componentName =
    file
      .replace(/\.svg$/, '')
      .split('-')
      .map((part) => part[0].toUpperCase() + part.slice(1))
      .join('') + 'Icon';
  const code = await compileIcon(
    await readFile(new URL(file, sourceDirectory), 'utf8'),
    componentName,
  );
  if (output.has(`${componentName}.tsx`))
    throw new Error('Duplicate generated icon name');
  output.set(
    `${componentName}.tsx`,
    `// Generated from src/assets/icons/${file}. Do not edit.\n${code}\n`,
  );
}
await mkdir(outputDirectory, { recursive: true });
for (const [name, content] of output) {
  const destination = new URL(name, outputDirectory);
  const existing = await readFile(destination, 'utf8').catch(() => null);
  if (existing === content) continue;
  const temporary = new URL(`.${name}.${process.pid}.tmp`, outputDirectory);
  await writeFile(temporary, content);
  await rename(temporary, destination);
}
for (const name of await readdir(outputDirectory)) {
  if (name.endsWith('.tsx') && !output.has(name))
    await rm(new URL(name, outputDirectory));
}
console.log(
  `Generated ${output.size} icons in ${fileURLToPath(outputDirectory)}`,
);
