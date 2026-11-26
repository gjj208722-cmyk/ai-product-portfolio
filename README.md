# 郭梦杰 · AI 产品经理实习作品集

在线地址：<https://gjj208722-cmyk.github.io/ai-product-portfolio/>

这是一个纯静态的个人作品集，用来快速展示三个项目的产品判断、方案取舍和完整推演过程。

## 页面结构

- `index.html`：作品集首页，快速浏览三个项目与产品方法
- `full-portfolio.html`：完整作品集入口，在线打开或下载三份 PDF
- `work/meeting-agent.html`：会议行动助手案例
- `work/business-qa.html`：经营问数助手案例
- `work/expense-system.html`：差旅报销与预算预警案例

## 项目文件

| 项目 | 页数 | PDF |
| --- | ---: | --- |
| 会议行动助手 | 12 | `assets/pdf/meeting-agent.pdf` |
| 经营问数助手 | 8 | `assets/pdf/business-qa.pdf` |
| 差旅报销与预算预警 | 7 | `assets/pdf/expense-system.pdf` |

三份项目文件共 27 页，网页版负责快速建立判断，PDF 负责保留完整推演过程。

## 本地预览

在 `portfolio` 目录运行：

```powershell
python -m http.server 8080
```

然后打开 <http://localhost:8080/>。

## 发布

站点通过 GitHub Pages 发布，来源为 `main` 分支根目录。更新内容后提交并推送即可：

```powershell
git add -A
git commit -m "Update portfolio"
git push
```

页面没有后端依赖，所有资源均使用相对路径，可直接部署到任意静态托管平台。
