import { ChevronLeft, MessageCircleHeart } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Member } from '@/lib/types';
import { MemberAvatar } from './member-avatar';

/** 每个页面最外面的一层：内容居中，宽度和手机屏幕差不多。 */
export function Page({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col gap-4 px-4 pb-[calc(2.5rem+env(safe-area-inset-bottom))]">
      {children}
    </main>
  );
}

/** 首页顶部：左边是应用名，右边是“我”的头像，点头像进入“我”页面。 */
export function HomeHeader({ me }: { me: Member }) {
  return (
    <header className="sticky top-0 z-10 -mx-4 flex items-center justify-between bg-background/85 px-4 pt-[calc(0.75rem+env(safe-area-inset-top))] pb-2 backdrop-blur">
      <h1 className="text-2xl font-bold tracking-tight">报平安</h1>
      <Link
        href="/me"
        aria-label={`${me.name}，打开我的页面`}
        className="rounded-full transition active:scale-95"
      >
        <MemberAvatar name={me.name} className="ring-2 ring-white" />
      </Link>
    </header>
  );
}

/** 其他页面顶部：一个返回首页的按钮，加上页面标题。 */
export function PageHeader({ title }: { title: string }) {
  return (
    <header className="sticky top-0 z-10 -mx-4 flex items-center gap-1 bg-background/85 px-2 pt-[calc(0.5rem+env(safe-area-inset-top))] pb-2 backdrop-blur">
      <Link
        href="/"
        aria-label="返回首页"
        className="grid size-11 place-items-center rounded-full text-foreground transition active:bg-muted"
      >
        <ChevronLeft className="size-6" />
      </Link>
      <h1 className="text-xl font-bold">{title}</h1>
    </header>
  );
}

/** 一块白色圆角卡片。 */
export function Card({ children }: { children: ReactNode }) {
  return (
    <section className="rounded-3xl bg-card p-5 shadow-sm ring-1 ring-border/60">
      {children}
    </section>
  );
}

/** 一段内容上方的小标题。 */
export function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="mt-2 px-1 text-lg font-bold">{children}</h2>;
}

/** 列表里什么都没有时显示的提示。 */
export function EmptyState({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-3xl bg-card px-6 py-10 text-center shadow-sm ring-1 ring-border/60">
      <span className="grid size-16 place-items-center rounded-full bg-secondary text-secondary-foreground">
        <MessageCircleHeart className="size-8" />
      </span>
      <p className="font-semibold">{title}</p>
      <p className="text-muted-foreground">{detail}</p>
    </div>
  );
}

/** 红色的出错提示。 */
export function ErrorMessage({ children }: { children: ReactNode }) {
  return (
    <p role="alert" className="rounded-2xl bg-rose-50 px-4 py-3 font-semibold text-rose-700">
      {children}
    </p>
  );
}
