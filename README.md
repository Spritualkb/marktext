<p align="center"><img src="static/logo-small.png" alt="MarkText 中文版" width="100" height="100"></p>

<h1 align="center">MarkText 中文版</h1>

<div align="center">
  <strong>下一代 Markdown 编辑器的中文发行版</strong><br>
  基于 MarkText 进行中文化、中文版标识和 GitHub 自动化打包发布适配。<br>
  <sub>支持 Linux、macOS 和 Windows。</sub>
</div>

<br>

<div align="center">
  <a href="https://github.com/Spritualkb/marktext/releases">
    <img src="https://img.shields.io/github/downloads/Spritualkb/marktext/total.svg" alt="downloads">
  </a>
  <a href="LICENSE">
    <img src="https://img.shields.io/github/license/Spritualkb/marktext.svg" alt="license">
  </a>
  <a href="https://github.com/Spritualkb/marktext/actions/workflows/build.yml">
    <img src="https://img.shields.io/github/actions/workflow/status/Spritualkb/marktext/build.yml?branch=develop" alt="build">
  </a>
  <a href="https://github.com/Spritualkb/marktext/actions/workflows/release.yml">
    <img src="https://img.shields.io/github/actions/workflow/status/Spritualkb/marktext/release.yml?label=release" alt="release">
  </a>
</div>

## 项目说明

这是一个面向中文用户的 **MarkText 中文版** 仓库，当前版本做了这些调整：

- 主界面、菜单、右键菜单、偏好设置、命令面板等主要用户界面改为中文。
- 应用名称、标题栏、关于窗口、帮助入口等位置明确标注为“MarkText 中文版”。
- GitHub Actions 已适配到当前仓库，可自动执行构建、测试和 release 发布。
- 发布产物元信息已指向当前仓库 `Spritualkb/marktext`，避免误发到上游仓库。

## 功能特性

- 所见即所得的 Markdown 编辑体验。
- 支持 CommonMark、GitHub Flavored Markdown 及常见扩展。
- 支持表格、数学公式、流程图、代码高亮、图片粘贴与导出。
- 提供多种主题、源码模式、打字机模式、专注模式。
- 支持 HTML / PDF 导出和图片上传器配置。

## 截图

![](docs/marktext.png?raw=true)

## 下载与安装

自动构建生成的安装包会发布到：

- [GitHub Releases](https://github.com/Spritualkb/marktext/releases)

常见平台：

- macOS：下载 `marktext-%version%-mac.dmg` 或 zip 包
- Windows：下载 `marktext-setup.exe` 或 zip 包
- Linux：下载 `AppImage`、`deb`、`rpm` 或 `tar.gz`

## 文档

- [用户文档](docs/README.md)
- [开发文档](docs/dev/README.md)
- [Markdown 语法说明](docs/MARKDOWN_SYNTAX.md)
- [快捷键文档](docs/KEYBINDINGS.md)

## 本地开发

```bash
corepack yarn install
corepack yarn dev
```

常用命令：

```bash
corepack yarn lint
corepack yarn unit
corepack yarn build:bin
```

## 自动化打包发布

本仓库已经配置了两条 GitHub Actions 工作流：

- `build.yml`
  - 推送到 `main`、`master`、`develop` 时自动执行构建与测试。
- `release.yml`
  - 推送到 `release-v*` 分支时自动打包并发布 Release。
  - 也支持在 GitHub Actions 页面手动触发。

### 推荐发布方式

先提交当前改动，然后执行：

```bash
corepack yarn release:github
```

这个命令会：

1. 基于当前提交创建一个 `release-v<版本号>-zh-cn-时间戳` 分支。
2. 自动推送到 `origin`。
3. 触发 GitHub Actions 的 `release.yml` 工作流进行打包和发布。

如果你想自定义分支名或远端，也可以直接运行：

```bash
node tools/publishReleaseBranch.js --branch release-v0.17.1-zh-cn --remote origin
```

## 仓库地址

- 仓库主页：https://github.com/Spritualkb/marktext
- 问题反馈：https://github.com/Spritualkb/marktext/issues
- Release 页面：https://github.com/Spritualkb/marktext/releases

## 许可证

[MIT](LICENSE)
