// 这个文件是首页。Next.js 规定：app 文件夹里的 page.tsx 就是首页。
// 后缀 .tsx 表示这是 TypeScript 文件，并且里面可以写界面。

// export default 是第 3 课学过的默认导出。Next.js 靠它找到这个文件里的页面。
// HomePage 是一个函数。名字可以自己起，习惯用大写字母开头。
export default function HomePage() {
  // return 的内容，就是浏览器里显示的内容。<p> 表示一段文字。
  return <p>SeniorCare 准备好了。</p>;
}
