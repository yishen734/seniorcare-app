import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  formatDate,
  formatTime,
  getDayKey,
  getGreeting,
  getPreviousDayKey,
} from '../src/lib/dates';

test('getDayKey 按北京时间算日期', () => {
  // UTC 的 12 月 8 日 16:30，北京时间已经是 12 月 9 日 00:30。
  assert.equal(getDayKey(new Date('2026-12-08T16:30:00Z')), '2026-12-09');
  assert.equal(getDayKey(new Date('2026-12-08T15:59:00Z')), '2026-12-08');
  // 也可以直接传入保存下来的时间文字。
  assert.equal(getDayKey('2026-12-08T16:30:00.000Z'), '2026-12-09');
});

test('formatTime 区分今天、昨天和更早', () => {
  const now = new Date('2026-12-09T04:00:00Z'); // 北京时间 12:00
  assert.equal(formatTime('2026-12-09T01:12:00Z', now), '今天 09:12');
  assert.equal(formatTime('2026-12-08T10:30:00Z', now), '昨天 18:30');
  assert.equal(formatTime('2026-12-07T00:05:00Z', now), '12月7日 08:05');
});

test('getPreviousDayKey 能跨月、跨年', () => {
  assert.equal(getPreviousDayKey('2026-12-09'), '2026-12-08');
  assert.equal(getPreviousDayKey('2026-12-01'), '2026-11-30');
  assert.equal(getPreviousDayKey('2027-01-01'), '2026-12-31');
  assert.equal(getPreviousDayKey('2028-03-01'), '2028-02-29');
});

test('问候语和日期按北京时间', () => {
  assert.equal(getGreeting(new Date('2026-12-09T00:30:00Z')), '早上好'); // 北京 08:30
  assert.equal(getGreeting(new Date('2026-12-09T04:00:00Z')), '中午好'); // 北京 12:00
  assert.equal(getGreeting(new Date('2026-12-09T07:00:00Z')), '下午好'); // 北京 15:00
  assert.equal(getGreeting(new Date('2026-12-09T12:00:00Z')), '晚上好'); // 北京 20:00
  assert.equal(getGreeting(new Date('2026-12-09T18:00:00Z')), '夜深了'); // 北京 02:00
  assert.equal(formatDate(new Date('2026-12-09T04:00:00Z')), '12月9日 星期三');
});
