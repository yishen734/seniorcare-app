import { CircleCheck, Clock, Flame, PhoneCall } from 'lucide-react';
import { formatTime } from '@/lib/dates';
import { getMoodOption } from '@/lib/moods';
import type { DailyStatus, StatusKind } from '@/lib/types';
import { cn } from '@/lib/utils';
import { MemberAvatar } from './member-avatar';

// 三种状态各自的颜色、图标和标签。
const looks: Record<
  StatusKind,
  { card: string; badge: string; label: string; icon: typeof Clock }
> = {
  ok: {
    card: 'bg-emerald-50 ring-emerald-200',
    badge: 'bg-emerald-600 text-white',
    label: '已报平安',
    icon: CircleCheck,
  },
  help: {
    card: 'bg-rose-50 ring-rose-200',
    badge: 'bg-rose-600 text-white',
    label: '需要帮助',
    icon: PhoneCall,
  },
  pending: {
    card: 'bg-card ring-border',
    badge: 'bg-slate-200 text-slate-700',
    label: '尚未打卡',
    icon: Clock,
  },
};

/**
 * 状态卡：家人一眼看到这位长辈今天打卡了没有。
 * status 是今天的状态；streak 是连续打卡的天数，不传就不显示。
 */
export function StatusCard({ status, streak = 0 }: { status: DailyStatus; streak?: number }) {
  const look = looks[status.kind];
  const Icon = look.icon;
  const mood = status.mood ? getMoodOption(status.mood) : null;

  return (
    <section className={cn('rounded-3xl p-5 shadow-sm ring-1', look.card)}>
      <div className="flex items-center gap-3">
        <MemberAvatar name={status.name} className="size-14 text-xl ring-2 ring-white" />
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-xl font-bold">{status.name}</h2>
          <span
            className={cn(
              'mt-1 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-sm font-semibold',
              look.badge,
            )}
          >
            <Icon className="size-4" />
            {look.label}
          </span>
        </div>
        {mood && (
          <span className="text-5xl leading-none" role="img" aria-label={`心情${mood.label}`}>
            {mood.emoji}
          </span>
        )}
      </div>

      <p className="mt-4 text-lg font-semibold">{status.message}</p>

      <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-muted-foreground">
        {status.checkedInAt && <span>{formatTime(status.checkedInAt)}</span>}
        {status.kind === 'pending' && <span>没打卡只代表还没收到消息，可以打个电话问问。</span>}
        {streak > 1 && (
          <span className="inline-flex items-center gap-1">
            <Flame className="size-4 text-amber-500" />
            连续 {streak} 天
          </span>
        )}
      </div>
    </section>
  );
}
