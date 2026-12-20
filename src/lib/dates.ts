// 服务器可能不在中国时区，所以“今天是哪一天”统一按北京时间算。
const TIME_ZONE = 'Asia/Shanghai';

const partsFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

const weekdayFormatter = new Intl.DateTimeFormat('zh-CN', {
  timeZone: TIME_ZONE,
  weekday: 'long',
});

type DateParts = { year: string; month: string; day: string; hour: string; minute: string };

function getParts(date: Date): DateParts {
  const parts: DateParts = { year: '', month: '', day: '', hour: '', minute: '' };

  for (const part of partsFormatter.formatToParts(date)) {
    if (part.type in parts) {
      parts[part.type as keyof DateParts] = part.value;
    }
  }

  return parts;
}

/**
 * 把时间变成 "2026-12-09" 这样的日期，用来判断两条记录是不是同一天。
 * 不传参数就是今天；也可以传入打卡记录里保存的时间文字。
 */
export function getDayKey(time: Date | string = new Date()): string {
  const { year, month, day } = getParts(new Date(time));
  return `${year}-${month}-${day}`;
}

const ONE_DAY = 24 * 60 * 60 * 1000;

/** 算出前一天的日期："2026-12-01" 的前一天是 "2026-11-30"。 */
export function getPreviousDayKey(dayKey: string): string {
  const [year, month, day] = dayKey.split('-').map(Number);
  const previous = new Date(Date.UTC(year, month - 1, day) - ONE_DAY);
  return previous.toISOString().slice(0, 10);
}

/** 把时间写成家人容易读的样子：今天 09:12、昨天 18:30、12月7日 08:05。 */
export function formatTime(isoTime: string, now: Date = new Date()): string {
  const date = new Date(isoTime);
  const { month, day, hour, minute } = getParts(date);
  const clock = `${hour}:${minute}`;
  const dayKey = getDayKey(date);
  const today = getDayKey(now);

  if (dayKey === today) return `今天 ${clock}`;
  if (dayKey === getPreviousDayKey(today)) return `昨天 ${clock}`;
  return `${Number(month)}月${Number(day)}日 ${clock}`;
}

/** 首页顶部显示的日期：12月9日 星期三。 */
export function formatDate(now: Date = new Date()): string {
  const { month, day } = getParts(now);
  return `${Number(month)}月${Number(day)}日 ${weekdayFormatter.format(now)}`;
}

/** 按北京时间的钟点，选一句问候。 */
export function getGreeting(now: Date = new Date()): string {
  const hour = Number(getParts(now).hour);

  if (hour < 5) return '夜深了';
  if (hour < 11) return '早上好';
  if (hour < 13) return '中午好';
  if (hour < 18) return '下午好';
  return '晚上好';
}
