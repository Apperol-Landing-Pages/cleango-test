import assert from 'node:assert/strict';
import { test } from 'node:test';
import { compileIcon } from './icon-pipeline.mjs';

const valid =
  '<svg viewBox="0 0 24 24" fill="none"><path d="M2 2L20 20" stroke="currentColor"/></svg>';

test('preserves scalable geometry and inherited color deterministically', async () => {
  const output = await compileIcon(valid, 'SampleIcon');
  assert.match(output, /viewBox="0 0 24 24"/);
  assert.match(output, /currentColor/);
  assert.match(output, /aria-hidden="true"/);
  assert.equal(output, await compileIcon(valid, 'SampleIcon'));
});

for (const [name, source] of [
  ['script', '<svg viewBox="0 0 24 24"><script>alert(1)</script></svg>'],
  ['event attribute', valid.replace('<path ', '<path onload="alert(1)" ')],
  [
    'external resource',
    '<svg viewBox="0 0 24 24"><image href="https://example.test/a.svg"/></svg>',
  ],
  ['colliding IDs', valid.replace('<path ', '<path id="same" ')],
  ['missing viewBox', '<svg><path d="M0 0"/></svg>'],
  ['hardcoded color', valid.replace('currentColor', '#000')],
  [
    'document entity',
    '<!DOCTYPE svg [<!ENTITY x SYSTEM "file:///etc/passwd">]>' + valid,
  ],
]) {
  test(`rejects ${name}`, async () => {
    await assert.rejects(compileIcon(source, 'SampleIcon'));
  });
}
