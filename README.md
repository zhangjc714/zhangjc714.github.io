# 张敬川个人主页

这个 Jekyll 站点采用 academic-homepage 演示站的 Home 布局。英文首页在 `/`，中文首页在 `/zh.html`。[模板演示](https://luost.me/academic-homepage/)

## 本地预览

在 Windows 上双击根目录的 `preview.bat`，浏览器会自动打开英文首页。点击右上角的“中文”即可切换语言。保留启动窗口，修改页面、数据或样式后，等待构建完成并刷新浏览器。关闭窗口即可停止服务。修改 `_config.yml` 后需要重新启动。

预览默认使用 [127.0.0.1:41774](http://127.0.0.1:41774/)。端口被占用时会自动选用空闲端口，实际地址显示在启动窗口中。重复双击会打开已运行的预览。

本机预览环境位于 `%LOCALAPPDATA%\zhangjc714-preview`。其他电脑上可先安装带 Devkit 的 [RubyInstaller](https://rubyinstaller.org/downloads/) 和 Bundler，在仓库根目录执行一次 `bundle install`，再双击 `preview.bat`。也可以通过命令行预览并打开 [localhost:4000](http://localhost:4000/)。

```sh
bundle install
bundle exec jekyll serve
```

## 更新内容

- 在 `_data/profile.yml` 更新简介、经历和个人链接。侧栏用 `email`、`location` 和 `institution` 显示邮箱、地点和学校。`portrait_url` 留空时显示灰色圆形默认头像。
- 在 `_data/industry.yml` 更新产学合作项目的中英文内容。首页和详情页共用项目名称、合作单位、参与时间与结构图。独立页面为 `/industry.html` 和 `/industry-zh.html`，首页的项目详情链接使用 `#pangang` 和 `#xinyu` 定位。原来的四个项目地址保留为跳转页。
- 用 draw.io 编辑 `_diagrams/industry/` 下的系统架构图、攀钢趋势图、新钢预测曲线和动态优化前后对比图，将同名 SVG 导出至 `assets/images/industry/`。架构图按项目 ID 和语言命名，例如 `pangang-zh.svg`。结果配图按 `chart` 字段和语言命名。新钢动态优化的第二张图使用 `companion_chart` 字段，替代文本写在 `companion_alt` 中。新钢静态优化方案对比沿用原有 SVG。源图虽不参与 Jekyll 构建，仍会出现在仓库中。图稿和网页都应避免包含原始记录、精确生产时间、现场操作参数组合和企业内部照片。

## 维护论文

1. 以 `_publications/lead.md` 为例，新建 `_publications/<论文标识>.md`。在 `zh/publications/` 下复制一份 `lead.html` 并改为相同标识的 HTML 文件名。该文件仅提供中文入口，Jekyll 按文件名读取同一份论文数据。两个详情地址分别为 `/publications/<论文标识>.html` 和 `/zh/publications/<论文标识>.html`。
2. 用 `kind` 区分期刊（`journal`）和会议（`conference`），用 `year` 指定出版年。英文标题采用句式大小写，标题及副标题首词大写，保留专有名词和缩写的大小写。在作者姓名后用 `*` 标示通讯作者、`†` 标示共同贡献。用 `url_external` 填写论文链接，有公开代码时填写 `code`。需要在首页展示时填写 `selected_order`。
3. 在 `summary` 填写中英文一句话总结，卡片和详情自动共用。配图放在 `assets/images/publications/`，用 `cover` 填写路径，在 `cover_alt` 中提供中英文图号及说明。
4. 在 `abstract.en` 和 `abstract.zh` 中填写中英文摘要，优先使用论文自带的双语摘要。用 `contributions` 保留论文原文，在 `contributions_zh` 逐条填写中文译文。贡献原文为中文时设 `contributions_lang: zh-CN`，无需重复填写译文。未单列贡献的论文可摘录引言或结论原句，用 `excerpt_from` 指明 `introduction` 或 `conclusion`。
