import type { Role } from './types';

/** 头像上显示称呼的最后一个字：“王奶奶”显示“奶”，“小明”显示“明”。 */
export function getAvatarText(name: string): string {
  return Array.from(name.trim()).at(-1) ?? '?';
}

/**
 * 给每个称呼固定分配一个颜色编号（0 到 colorCount - 1）。
 * 同一个称呼每次算出来都一样，所以同一个人的头像颜色不会变。
 */
export function getColorIndex(name: string, colorCount: number): number {
  let total = 0;
  for (const character of name) {
    total += character.codePointAt(0) ?? 0;
  }
  return total % colorCount;
}

export function getRoleLabel(role: Role): string {
  return role === 'elder' ? '长辈' : '家人';
}
