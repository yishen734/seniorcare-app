import type { Mood } from './types';

/** 三种心情，以及它们在界面上显示的表情和文字。 */
export const moodOptions: { value: Mood; emoji: string; label: string }[] = [
  { value: 'good', emoji: '😊', label: '很好' },
  { value: 'okay', emoji: '😐', label: '一般' },
  { value: 'unwell', emoji: '😣', label: '不舒服' },
];

export function getMoodOption(mood: Mood) {
  return moodOptions.find((option) => option.value === mood) ?? moodOptions[0];
}

/** 检查一个值是不是三种心情之一。浏览器发来的数据要先检查再使用。 */
export function isMood(value: unknown): value is Mood {
  return value === 'good' || value === 'okay' || value === 'unwell';
}
