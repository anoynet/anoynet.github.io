---
title: "Anoy CLI（示範項目）"
date: 2026-12-27T00:20:00+08:00
draft: true
tagline: "在終端整理 OSINT 線索與檢查網絡設定的命令列工具（本地示範，尚未於 GitHub 發佈）"
description: "Anoy CLI 是示範用的開源項目頁面，示範如何透過 front matter 連結 GitHub 儲存庫、Release 與授權資訊。"
repo: "https://github.com/anoynet"
releases: "https://github.com/anoynet"
homepage: ""
license: "MIT"
language: "Go"
version: "v0.1.0-demo"
status: "開發中"
platforms: ["Linux", "macOS", "Windows"]
tags: ["CLI", "OSINT", "開源"]
featured: true
---

## 項目定位 {#overview}

Anoy CLI 是一個**示範用的開源項目頁面**，用來展示項目發佈的內容結構：左側說明項目定位、功能與安裝方式，右側列出狀態、版本、語言、授權與 GitHub 入口。

實際發佈項目時，把 `repo`、`releases` 換成真實的 GitHub 連結，並在 `draft` 改為 `false` 後推送即可。

## 主要功能 {#features}

- **整理線索**：把零散的網域、IP 與筆記整理成可重現的調查紀錄。
- **檢查設定**：快速檢視本機網絡設定與 DNS 解析結果。
- **輸出報告**：以 Markdown 產生可分享的摘要。

## 安裝 {#install}

```bash
go install github.com/anoynet/anoy-cli@latest
```

執行：

```bash
anoy check --dns
anoy notes add "example.com" --tag osint
```

## 參與開發 {#contribute}

- 原始碼與 Issue 追蹤都在 GitHub。
- 送 Pull Request 前，請先閱讀儲存庫的 `CONTRIBUTING.md`。
- 安全性問題請依 `SECURITY.md` 私下回報，不要直接開公開 Issue。
