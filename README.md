# 苏东坡的一生 - 数据可视化交互课程

## 📖 项目简介

这是一个面向小学高年级学生的交互式网页课程，通过数据可视化的方式讲述苏东坡的一生。

### 数据来源

- 《苏轼年谱》(孔凡礼)
- 《苏轼全集》
- 《宋史》
- 维基百科、百度百科、古诗文网

## 🛠️ 技术栈

- **前端框架**: 纯 HTML + CSS + JavaScript
- **图表库**: ECharts.js
- **地图库**: Leaflet.js
- **地图瓦片**: 高德地图

## 📦 项目结构

```
sudongpo-course/
├── index.html              # 主页面
├── css/
│   └── style.css          # 样式文件
├── js/
│   ├── main.js            # 主入口
│   ├── timeline.js        # 时间轴模块
│   ├── map.js             # 地图模块
│   ├── works.js           # 作品统计模块
│   ├── friends.js         # 朋友圈模块
│   ├── food.js            # 美食模块
│   └── quiz.js            # 测验模块
└── data/
    └── sudongpo-data.js   # 学术数据
```

## 🚀 部署方式

### 方式一：本地预览

使用 Python 启动简单服务器：

```bash
cd sudongpo-course
python3 -m http.server 8080
```

然后访问 http://localhost:8080

### 方式二：部署到服务器

将整个 `sudongpo-course` 文件夹上传到任意 Web 服务器即可。

### 方式三：部署到 GitHub Pages

1. 在 GitHub 创建新仓库
2. 上传所有文件
3. 在仓库设置中启用 GitHub Pages
4. 选择 main 分支作为源

### 方式四：部署到 Vercel/Netlify

直接将项目拖拽到 Vercel 或 Netlify 部署界面即可。

## 📊 数据模块

1. **时间轴** - 25个人生重要节点
2. **足迹地图** - 15个主要居留地
3. **作品统计** - 4328篇作品分类统计
4. **朋友圈** - 12位重要好友关系
5. **美食故事** - 7道东坡美食
6. **小测验** - 10道测试题

## 📱 响应式设计

支持桌面端和移动端访问。

## 📄 许可证

本项目仅供教育用途。
