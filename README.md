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
- 在 `_data/industry.yml` 更新产学合作项目的标题和首页摘要。攀钢与新钢的英文详情页分别为 `pangang.md` 和 `xinyu.md`，中文页为 `pangang-zh.md` 和 `xinyu-zh.md`。图表存放在 `assets/images/industry/`，模板会在 `figure` 路径后加上 `-en.svg` 或 `-zh.svg`。
- 在 `_publications/` 增加论文。两种语言共用一份论文数据。英文标题采用句式大小写，标题及副标题首词大写，保留专有名词和缩写的大小写。给作者姓名追加 `*` 标示通讯作者，追加 `†` 标示共同第一作者。用 `code` 填写代码仓库地址，用 `selected_order` 指定论文在首页精选中的序号。论文配图存放在 `assets/images/publications/`，用 `cover` 填写路径，并在 `cover_alt` 中提供中英文说明。
