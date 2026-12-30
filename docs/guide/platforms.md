# 全平台安装与权限

Telior 支持 macOS、Windows、Linux 作为主力电脑（被控端或控制端），支持 iOS、iPadOS、iPhone Duo 和 Android 作为随身主控端。

## 平台支持一览

| 平台 | 主力主机（被控） | 随身控制 | 获取方式 |
| --- | :---: | :---: | --- |
| macOS | 支持 | 支持 | [下载中心](https://cn.telior.app/download#macos) |
| Windows | 支持 | 支持 | [下载中心](https://cn.telior.app/download#windows) |
| Linux | 支持（X11 + OpenH264） | 支持 | 一键脚本或 [下载中心](https://cn.telior.app/download#linux) |
| iOS / iPadOS / Duo | 屏幕观看 | 支持 | [TestFlight](https://testflight.apple.com/join/st9Cb9XT) |
| Android | 屏幕与音频共享 | 支持 | [下载中心](https://cn.telior.app/download#android) |

## macOS 权限与合盖运行

首次在 Mac 上作为主力电脑运行时，请在「系统设置 → 隐私与安全性」中开启：

- **屏幕录制**：用于采集并编码桌面画面。
- **辅助功能**：用于接收鼠标、触控板与键盘输入。

如需在 MacBook 合盖后继续远程访问：

1. 将 MacBook 接通电源。
2. 打开 Telior 设置，开启「合盖保持可远程」。
3. 连接时可启用虚拟适配屏继续操作完整桌面。

## Windows 安装与会话内更新

Windows 安装包提供免驱虚拟适配屏与本人专属物理隐私屏能力。在远端 Windows 主机运行 Telior 后，你还可以从手机或 Mac 的远控会话控制中心直接检查并确认更新该台 Windows 主机的 Telior 客户端，无需手动切回桌面下载安装包。

## Linux 一键安装与登录

在支持的 Linux 桌面（X11 会话，需 OpenH264）中运行：

```bash
# 基础安装
curl -fsSL https://remote.telior.app/install | bash

# 连同桌面环境支持安装
curl -fsSL https://remote.telior.app/install | bash -s -- --with-desktop
```

常用命令行登录与状态检查：

```bash
telior-linux login --qr        # 扫码登录（推荐）
telior-linux login -u <用户名> # 账号密码登录
telior-linux status            # 查看在线状态
telior-linux logout            # 退出登录
```

## iOS、iPadOS 与 Android

- **iOS / iPadOS / iPhone Duo**：通过官方 [TestFlight 链接](https://testflight.apple.com/join/st9Cb9XT) 安装。
- **Android**：前往下载中心获取安装包；开启屏幕共享时系统会弹出录屏确认框，支持同时采集系统播放音频。
