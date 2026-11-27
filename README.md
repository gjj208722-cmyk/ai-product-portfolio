# 作品集

在线地址：<https://gjj208722-cmyk.github.io/ai-product-portfolio/>

单页目录，仅保留作品集说明和三个项目入口。点击项目直接打开对应 PDF。

## 文件

- `index.html`：作品集主页
- `demo/meeting/`：会议行动助手 Demo 视频页
- `assets/pdf/meeting-agent.pdf`：会议行动助手，25 页（尾部附 PRD）
- `assets/pdf/business-qa.pdf`：经营问数助手，14 页（尾部附 PRD）
- `assets/pdf/expense-system.pdf`：差旅报销与预算预警，7 页
- `assets/video/meeting-agent-demo-1080p.mp4`：会议行动助手演示视频（1080p）
- `assets/video/meeting-agent-demo-720p.mp4`：会议行动助手演示视频（720p，默认播放）

## 本地预览

```powershell
python -m http.server 8080
```

然后打开 <http://localhost:8080/>。

## 更新

```powershell
git add -A
git commit -m "Update portfolio"
git push
```
