import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const paths = new Set(
  execFileSync(
    'git',
    ['ls-files', '-z', '--cached', '--others', '--exclude-standard'],
    { encoding: 'utf8' },
  )
    .split('\0')
    .filter(Boolean),
);
const forbidden = [];
for (const path of paths) {
  const name = path.split('/').at(-1);
  if (
    /\.(md|markdown)$/i.test(name) ||
    (/^\.env(?:\.|$)/.test(name) && !/\.example$/.test(name)) ||
    /\.(pem|key|p12|pfx|jks|keystore)$/i.test(name) ||
    /(^|\/)(node_modules|\.next|coverage|playwright-report|test-results|storybook-static)\//.test(
      path,
    ) ||
    path.startsWith('apps/web/src/icons/generated/')
  )
    forbidden.push(path);
  if (/\.(m?[jt]sx?|json|ya?ml|env|example)$/.test(name)) {
    const content = readFileSync(path, 'utf8');
    if (/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/.test(content))
      forbidden.push(`${path}: private key material`);
  }
}
if (forbidden.length)
  throw new Error(`Files excluded by project policy:\n${forbidden.join('\n')}`);
console.log(`Repository policy checked (${paths.size} files).`);
