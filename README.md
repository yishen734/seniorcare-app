# 报平安（SeniorCare）

长辈每天点一下，报个平安；家人随时看得到，可以回复。这是课程第 4–11 课的教学项目。

## 安装和运行

需要先装好 Git 和 Node.js（22.13 或更高）。

```
git clone https://github.com/yishen734/seniorcare-app.git
cd seniorcare-app
npm install
npm run dev
```

然后用浏览器打开 <http://localhost:3000>。

## 换到某一课

```
npm run sync            # 取得老师新发布的课
npm run lesson 5        # 换成第 5 课做完的样子
npm run lesson 5 start  # 换成第 5 课开始时的样子
```
