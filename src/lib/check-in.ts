import type { StatusKind } from './types';

/** 第一课写的函数：根据两个判断，生成一句给人读的消息。 */
export function getDailyMessage(name: string, hasCheckedIn: boolean, needsHelp: boolean): string {
  if (!hasCheckedIn) {
    return `${name}今日尚未打卡。`;
  }
  if (needsHelp) {
    return `${name}表示需要帮助，请联系确认。`;
  }
  return `${name}今日已报平安。`;
}

/**
 * 同样的两个判断，这次返回状态的名字。
 * 消息是给人读的。界面要知道“现在是哪一种状态”，才能决定用什么颜色，
 * 所以另外返回一个固定的名字。
 */
export function getStatusKind(hasCheckedIn: boolean, needsHelp: boolean): StatusKind {
  if (!hasCheckedIn) {
    return 'pending'; // 今天还没打卡：白色的卡片
  }
  if (needsHelp) {
    return 'help'; // 打卡了，并且需要帮助：红色的卡片
  }
  return 'ok'; // 打卡了，一切平安：绿色的卡片
}
