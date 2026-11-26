# AI Product Portfolio

这是一个纯静态的 AI 产品经理实习作品集原型，包含：

- 首页：`index.html`
- 会议行动助手：`work/meeting-agent.html`
- 经营问数助手：`work/business-qa.html`
- 差旅报销与预算预警：`work/expense-system.html`

## 本地预览

在 `portfolio` 目录运行：

```powershell
python -m http.server 8080
```

然后打开 `http://localhost:8080/`。

## 上线方式

### 方式一：Netlify Drop（最快）

1. 将 `portfolio` 文件夹压缩为 zip。
2. 打开 <https://app.netlify.com/drop>。
3. 把 zip 拖进去。
4. 得到临时域名后登录认领，并在 Site settings 中修改站点名。

### 方式二：Vercel

在 `portfolio` 目录执行：

```powershell
npx vercel
```

按提示登录并把输出目录设为当前目录。

### 方式三：GitHub Pages

将 `portfolio` 内容推送到 GitHub 仓库，开启 Pages，选择主分支根目录。

## 上线前替换

- `index.html` 与三个案例页中的 `hello@example.com`
- 首页 `about` 区域中的联系方式与技能
- 会议助手 Demo 地址（如更换部署）
- 如需简历下载，把 PDF 放到 `assets/` 并增加下载按钮
- 把页面中的示意截图替换成你的真实截图或补充更多界面

## 建议的简历写法

```text
作品集：yourname.vercel.app
```

在 Word 中选中“作品集”文字，使用 `Ctrl+K` 绑定网址。项目 Demo 链接放在对应项目标题下面，不要放完整长 URL。
