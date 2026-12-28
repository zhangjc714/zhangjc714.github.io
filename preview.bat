@echo off
setlocal
chcp 65001 >nul
title 个人主页 - Jekyll 本地预览
cd /d "%~dp0" || exit /b 1
echo 正在准备网站，请保留此窗口。关闭窗口即可停止预览。

set "PREVIEW_RUNTIME=%LOCALAPPDATA%\zhangjc714-preview"
if exist "%PREVIEW_RUNTIME%\ruby\bin\ruby.exe" (
    set "GEM_HOME=%PREVIEW_RUNTIME%"
    set "GEM_PATH=%PREVIEW_RUNTIME%"
    "%PREVIEW_RUNTIME%\ruby\bin\ruby.exe" -EUTF-8 _scripts\preview.rb %*
) else (
    set "PREVIEW_RUNTIME="
    call bundle exec ruby -EUTF-8 _scripts\preview.rb %*
)
if errorlevel 1 (
    echo 预览启动失败。请查看上面的错误信息和 README.md 中的本地预览说明。
    pause
    exit /b 1
)
