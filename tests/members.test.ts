import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getAvatarText, getColorIndex } from '../src/lib/members';
import { getMoodOption, isMood } from '../src/lib/moods';

test('头像的文字和颜色', () => {
  assert.equal(getAvatarText('王奶奶'), '奶');
  assert.equal(getAvatarText('小明'), '明');
  assert.equal(getAvatarText(''), '?');
  assert.equal(getColorIndex('王奶奶', 6), getColorIndex('王奶奶', 6));
  assert.ok(getColorIndex('小明', 6) >= 0 && getColorIndex('小明', 6) < 6);
});

test('心情只认三种', () => {
  assert.equal(isMood('good'), true);
  assert.equal(isMood('happy'), false);
  assert.equal(getMoodOption('unwell').label, '不舒服');
});
