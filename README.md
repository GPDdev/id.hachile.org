# Hachile ID

[打开卡册](https://id.hachile.org/) | [个人主页](https://home.hachile.org/) | [English](https://id.hachile.org/en/)

我用五张像素风格的身份卡区分主号、开发账号、社群管理员和两个机器人。每张卡都有一幅独立的风景、一句介绍、公开 QQ 号和对应的站点。

| 身份 | 用途 |
| --- | --- |
| [Gunpowder](https://id.hachile.org/#gunpowder) | 个人主页和日常交流 |
| [GPDdev](https://id.hachile.org/#gpddev) | 软件和游戏开发 |
| [TJAI Admin](https://id.hachile.org/#tjai) | 同济 AI 社群管理 |
| [Hachile Bot](https://id.hachile.org/#hachile) | 官方 QQ 机器人 |
| [小五](https://id.hachile.org/#xiaowu) | QQ 群日常管理 |

## 浏览与分享

点选身份、使用左右方向键，或在手机上左右滑动卡面。点 QQ 号复制号码，点分享按钮复制当前语言下的卡片链接。二维码只编码同一条公开链接。站点支持简中、繁中、英语、日语、韩语、德语、法语及意大利语。浏览器本地保存明暗模式偏好。

## 本地预览

GitHub Pages 从 main 分支根目录发布，生成好的页面已经提交。在本仓库根目录运行以下命令，然后访问 [本地页面](http://127.0.0.1:8023/)。

```sh
python -m http.server 8023 --bind 127.0.0.1
```

## 维护

修改 `tools/build.py` 中的公开账号和链接，以及 `tools/copy.json` 中的八语介绍。保留已有片段标识，避免已分享的卡片和 Hachi 入口失效。像素场景在 `assets/scenes.js` 中绘制，交互在 `app.js` 中。提交前使用 Python 3.10 或更高版本重新生成页面并检查。

```sh
python -m pip install -r tools/requirements.txt
python tools/build.py
python tools/test_site.py
```

切换五个身份，检查对应站点、号码、扫码结果及语言切换。请通过 [Issues](https://github.com/GPDdev/id.hachile.org/issues) 报告问题，不要提交未公开的账号信息。

## 许可

代码采用 [MIT 许可证](LICENSE)。主号头像取自 [Home](https://github.com/GPDdev/home.hachile.org)，保留其 [Apache 2.0 许可](assets/Apache-2.0.txt)。开发号和社群标识分别来自 [Dev](https://github.com/GPDdev/dev.hachile.org) 和 [TJAI](https://github.com/GPDdev/tjai.hachile.org)。账号名称和图标仅用于标示对应身份。
