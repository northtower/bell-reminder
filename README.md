# 小铃铛

> 用录制好的家长声音定时提醒孩子，引入"第三方"减少亲子摩擦。

---

## 是什么

一款儿童智能闹铃，家长提前录好声音（喝水了、吃饭了、收玩具了……），到时间自动播放。  
孩子听到的是熟悉的声音，而不是父母当面催促，避免"你怎么又不听话"式的冲突。

---

## 核心功能

| 功能 | 说明 |
|---|---|
| 新建提醒 | 设置名称、时间、是否重复、录制语音 |
| 重复模式 | 不重复 / 每天 / 工作日 / 周末 / 自定义星期 |
| 录音语音 | 录制家长声音，保存为 base64 持久存储 |
| 预告提醒 | 可选：提前 3/5/10/15 分钟播放过渡提示 |
| 提醒触发 | 全屏浮层 + 播放录音，孩子点"好的"关闭 |
| 编辑 / 删除 | 支持对已有提醒进行修改或删除 |
| 启用 / 停用 | 每条提醒可单独开关，不用删除 |

---

## 界面结构

```
首页（提醒列表）
├── 今天 / 全部 Tab
├── 提醒卡片（时间、名称、标签、开关、编辑/删除）
├── 新建提醒 按钮（底部悬浮）
└── 提醒浮层（时间到时自动弹出，播放录音，"好的"关闭）

新建/编辑页
├── 提醒名称
├── 提醒时间（小时 : 分钟）
├── 重复（Switch + 类型选择）
├── 语音内容（录音按钮 + 试听）
└── 预告提醒（Switch + 提前分钟数）
```

---

## 技术栈

- **Taro 4** — 一套代码同时输出 H5 和微信小程序
- **React + TypeScript**
- **Zustand** — 状态管理，数据持久化到 `localStorage` / 微信 Storage
- **MediaRecorder API**（H5）/ **Taro.RecorderManager**（小程序）— 录音
- **HTMLAudioElement**（H5）/ **Taro.createInnerAudioContext**（小程序）— 播放

---

## 本地开发

```bash
cd bell-reminder
npm install

# H5 开发预览
npm run dev:h5
# 或构建后用 serve 预览
npm run build:h5
npx serve dist-h5 -l tcp://0.0.0.0:10086 -s

# 微信小程序（用微信开发者工具导入 dist-weapp 目录）
npm run build:weapp
```

---

## 数据说明

所有数据存储在本地，无需服务器。

```
Reminder
  id, title, time           基本信息
  repeatType, repeatDays    重复规则
  voiceUrl                  录音（base64 Data URL）
  enabled                   是否启用
  previewEnabled, previewMinutes   预告提醒
```
