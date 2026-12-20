import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { getAvatarText, getColorIndex } from '@/lib/members';
import { cn } from '@/lib/utils';

// 6 种颜色的样式。每个人按称呼固定分到其中一种。
const colors = [
  'bg-emerald-100 text-emerald-800', // 绿
  'bg-sky-100 text-sky-800', // 蓝
  'bg-amber-100 text-amber-800', // 黄
  'bg-rose-100 text-rose-800', // 红
  'bg-violet-100 text-violet-800', // 紫
  'bg-teal-100 text-teal-800', // 青绿
];

/**
 * 圆形头像：显示称呼的最后一个字，每个人有自己固定的颜色。
 * 接收两个属性：name 是称呼；className 是额外的样式，后面的问号表示可以不传。
 */
export function MemberAvatar({ name, className }: { name: string; className?: string }) {
  // 用称呼算出一个编号（0 到 5），再按编号从 colors 里取出一种颜色。
  // 同一个称呼每次算出的编号都一样，所以同一个人的颜色不会变。
  const color = colors[getColorIndex(name, colors.length)];

  // Avatar 和 AvatarFallback 是界面库里更基础的组件，负责画出那个圆。
  // cn(...) 把几段样式拼在一起。这两样都属于样式，读的时候可以跳过。
  return (
    <Avatar className={cn('size-11 after:hidden', className)}>
      <AvatarFallback className={cn('text-[1em] font-semibold', color)}>
        {/* 取出称呼的最后一个字：“小明”显示“明”。 */}
        {getAvatarText(name)}
      </AvatarFallback>
    </Avatar>
  );
}
