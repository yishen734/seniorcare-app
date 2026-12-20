// 整个应用用到的数据类型都在这里。

/** 身份只有两种：'elder' 是长辈，'family' 是家人。中间的竖线读作“或”。 */
export type Role = 'elder' | 'family';

export type Mood = 'good' | 'okay' | 'unwell';

export type MediaKind = 'image' | 'video';

/** 家里的一位成员。 */
export type Member = {
  id: number; // 编号，每个人不一样
  name: string; // 称呼
  role: Role; // 身份：长辈或家人
};

/** 一张照片或一段视频。 */
export type MediaItem = {
  id: number;
  fileName: string;
  kind: MediaKind;
};

/** 一条回复。 */
export type Reply = {
  id: number;
  authorName: string;
  text: string;
  createdAt: string;
};

/** 一次打卡。 */
export type CheckIn = {
  id: number;
  authorId: number;
  authorName: string;
  mood: Mood;
  needsHelp: boolean;
  text: string;
  createdAt: string;
  media: MediaItem[];
  replies: Reply[];
};

/** 状态的名字只有三种：'pending' 还没打卡，'help' 需要帮助，'ok' 已报平安。 */
export type StatusKind = 'pending' | 'help' | 'ok';

/** 一位长辈今天的状态。状态卡显示的就是它。 */
export type DailyStatus = {
  memberId: number; // 这位长辈的编号
  name: string; // 称呼
  kind: StatusKind; // 状态的名字
  message: string; // 给家人读的一句话
  mood: Mood | null; // 心情。null 的意思是“没有”：还没打卡时没有心情
  checkedInAt: string | null; // 打卡的时间。还没打卡时也是 null
};
