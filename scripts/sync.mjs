// 取得老师最新发布的课。老师每上一课，会把那一课的代码发布到网上。
// 用法：npm run sync
// 它只是把新一课的代码取下来，不会动你现在的任何文件。
// 取下来之后，用 npm run lesson 5 这样的命令，才会真的换成那一课的样子。

import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();

function git(...args) {
  return execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: 'pipe' });
}

if (existsSync(path.join(root, 'authoring'))) {
  console.log('这里是老师编写课程的文件夹，不需要更新。');
  process.exit(1);
}

if (!existsSync(path.join(root, '.git'))) {
  console.log('这个文件夹不是用 git clone 得到的，没法自动更新。');
  console.log('请按第 4 课“把项目跑起来”的步骤重新下载，或者请老师帮忙。');
  process.exit(1);
}

function listLessons() {
  const tags = git('tag', '--list', 'lesson-*').split('\n').filter(Boolean);
  return [...new Set(tags.map((tag) => Number(tag.slice(7, 9))))].sort((a, b) => a - b);
}

const before = listLessons();

try {
  // --force：老师修订过已经发布的课时，用新的代替旧的。
  git('fetch', '--force', '--tags', 'origin');
} catch (error) {
  console.log('没有更新成功。你的文件没有变化。');
  console.log('最常见的原因是网络连不上，过一会儿再试一次。还不行，就把下面这段话发给老师：');
  console.log(String(error.stderr || error.message).trim());
  process.exit(1);
}

const after = listLessons();
const added = after.filter((number) => !before.includes(number));

console.log(added.length > 0 ? `取到了新的课：第 ${added.join('、')} 课。` : '没有新的课。');
console.log(`现在有这些课：${after.join('、')}`);
console.log(`想看第 ${after.at(-1)} 课做完的样子，运行：npm run lesson ${after.at(-1)}`);
console.log(`想自己跟着写第 ${after.at(-1)} 课，运行：npm run lesson ${after.at(-1)} start`);
