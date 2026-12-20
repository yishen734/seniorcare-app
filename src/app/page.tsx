// 从别的文件导入这一页要用的东西。@/ 代表 src 文件夹。
import { HomeHeader, Page } from '@/components/kit/layout';
import { StatusCard } from '@/components/kit/status-card';
import { getDailyMessage, getStatusKind } from '@/lib/check-in';
// 导入的是类型时，写 import type。
import type { DailyStatus, Member } from '@/lib/types';

// app 文件夹里的 page.tsx 就是首页。
// 有人打开网址时，Next.js 调用这个函数，把它 return 的界面显示出来。
export default function HomePage() {
  // 现在还没有登录功能，先假装“我”是小明。
  const me: Member = { id: 2, name: '小明', role: 'family' };

  // 改这两个值，保存后看卡片怎样变化。
  const hasCheckedIn = true;
  const needsHelp = false;

  // 状态卡要的数据。kind 和 message 不手写，调用两个函数算出来。
  const status: DailyStatus = {
    memberId: 1,
    name: '王奶奶',
    kind: getStatusKind(hasCheckedIn, needsHelp),
    message: getDailyMessage('王奶奶', hasCheckedIn, needsHelp),
    mood: null, // 心情，下一课再算
    checkedInAt: null, // 打卡时间，下一课再算
  };

  return (
    // Page 是页面的外框：内容显示在屏幕中间，宽度和手机差不多。
    <Page>
      {/* 顶部栏。等号左边是属性名，右边花括号里是上面的变量 me。 */}
      <HomeHeader me={me} />
      {/* 状态卡。把上面准备好的 status 交给它。 */}
      <StatusCard status={status} />
    </Page>
  );
}
