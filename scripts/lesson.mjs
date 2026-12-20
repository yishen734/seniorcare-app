// 把整个项目换成某一课的样子。
// 用法：npm run lesson 5         第 5 课做完的样子（想直接看成品、读代码）
//      npm run lesson 5 start   第 5 课开始时的样子（想自己跟着写）
// 换之前，你改过、新建过的文件会先备份到 backup 文件夹，不会丢。
// 数据库里的数据和 .env.local 不受影响。

import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();

function git(...args) {
  return execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: 'pipe' });
}

if (existsSync(path.join(root, 'authoring'))) {
  console.log('这里是老师编写课程的文件夹，请用：node authoring/use-lesson.mjs 4');
  process.exit(1);
}

if (!existsSync(path.join(root, '.git'))) {
  console.log('这个文件夹不是用 git clone 得到的，没法切换到别的课。');
  console.log('请按第 4 课“把项目跑起来”的步骤重新下载，或者请老师帮忙。');
  process.exit(1);
}

// 现在有哪些课的代码：每一课有两个标签，例如 lesson-05-start 和 lesson-05。
const tags = git('tag', '--list', 'lesson-*').split('\n').filter(Boolean);
const numbers = [...new Set(tags.map((tag) => Number(tag.slice(7, 9))))].sort((a, b) => a - b);

const [numberText = '', mode = ''] = process.argv.slice(2);
const number = Number(numberText);
const wantsStart = mode === 'start';

if (!/^\d+$/.test(numberText) || (mode !== '' && !wantsStart)) {
  console.log('请写出要换成哪一课，例如：');
  console.log('  npm run lesson 4         第 4 课做完的样子');
  console.log('  npm run lesson 4 start   第 4 课开始时的样子');
  console.log(`现在有这些课：${numbers.join('、')}`);
  process.exit(1);
}

const tag = `lesson-${String(number).padStart(2, '0')}${wantsStart ? '-start' : ''}`;

if (!tags.includes(tag)) {
  console.log(`这个文件夹里还没有第 ${number} 课的代码。`);
  console.log('先运行 npm run sync，取得老师最新发布的课。');
  console.log(`现在有这些课：${numbers.join('、')}`);
  process.exit(1);
}

// 第一步：把你改过、新建过的文件备份起来。
const stamp = new Date().toISOString().replace(/[:.]/g, '-');
const backupDir = path.join(root, 'backup', stamp);
const changed = git('status', '--porcelain', '-z', '--untracked-files=all')
  .split('\0')
  .filter((entry) => entry.length > 3 && entry[0] !== 'D' && entry[1] !== 'D')
  .map((entry) => entry.slice(3));

let saved = 0;
for (const file of changed) {
  const current = path.join(root, file);
  if (existsSync(current)) {
    const target = path.join(backupDir, file);
    mkdirSync(path.dirname(target), { recursive: true });
    cpSync(current, target);
    saved += 1;
  }
}

// 第二步：把整个项目换成那一课的样子。
git('checkout', '--force', '--detach', tag);
git('clean', '--force', '-d', '--quiet', '--', 'src', 'tests');

// 第三步：删掉 Next.js 上次记下的“有哪些页面”。页面变少以后，旧记录会让类型检查报错。
// 它会在下次 npm run dev 或 npm run build 时自动重新生成。
for (const folder of ['.next/types', '.next/dev/types']) {
  try {
    rmSync(path.join(root, folder), { recursive: true, force: true });
  } catch {
    // 删不掉（比如 npm run dev 正开着）也没关系，开发服务器会自己更新。
  }
}

console.log(`项目现在是第 ${number} 课${wantsStart ? '开始时' : '做完'}的样子。`);
if (saved > 0) {
  console.log(`你改过的 ${saved} 个文件备份在 backup/${stamp}`);
}
