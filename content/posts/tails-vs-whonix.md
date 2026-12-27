---
title: "Tails 與 Whonix：兩種匿名作業系統隔離模型的實測比較"
date: 2026-12-20T16:05:00+08:00
draft: false
categories: ["工具與實測"]
tags: ["Tails", "Whonix", "Qubes OS", "匿名作業系統"]
author: "airgap_anne #6A3F"
replies: 67
featured: false
description: "Tails 把整個系統裝進USB 記憶棒，Whonix 把閘道與工作站拆成兩台虛擬機。兩種設計解決的是不同問題——選錯工具，比不選更危險。"
---

許多人第一次接觸匿名作業系統時，會在 Tails 與 Whonix 之間猶豫。它們常常被放在同一張比較表裡，但背後的設計哲學其實不同：Tails 追求「用完即忘」的整機匿名；Whonix 追求「工作站永遠不直接連網」的隔離。

## 兩種設計哲學 {#philosophy}

**Tails** 是一個可以從 USB 開機的 amnesic 作業系統。預設所有網絡流量強制經過 Tor，關機後記憶體與暫存資料消失，除非你明確啟用加密的永久儲存區。

**Whonix** 則把系統拆成兩個虛擬機：Gateway 負責連接 Tor，Workstation 只能透過 Gateway 上網，本身沒有任何直接對外連線。它可以跑在 VirtualBox、KVM 或 Qubes OS 上，其中 Qubes-Whonix 還能進一步把不同活動分散到獨立網域。

{{< figure src="/images/diagrams/tails-vs-whonix.svg" alt="Tails 與 Whonix 流量路徑比較：Tails 全系統經 Tor，Whonix 則由工作站透過閘道 VM 連上 Tor" caption="圖：Tails 與 Whonix 的流量路徑與隔離模型比較（Anoy 編輯部繪製）" >}}

## 實測比較 {#compare}

| 面向 | Tails | Whonix | Qubes-Whonix |
| --- | --- | --- | --- |
| 隔離模型 | 整機唯讀 + 加密持久區 | Gateway／Workstation 雙 VM | 多網域隔離 + 雙 VM |
| 流量路徑 | 全系統強制 Tor | 工作站僅能經 Gateway | 依網域分流 |
| 持久化 | 選用加密儲存區 | 可保存 VM 狀態 | 依 Qubes 網域保存 |
| 入門難度 | 低 | 中 | 高 |
| 適合情境 | 臨時使用、旅行、乾淨環境 | 長期匿名工作環境 | 高風險調查與多身份操作 |

## 它們不保護什麼 {#limits}

匿名作業系統不是魔法護盾，以下風險仍然存在：

- **瀏覽器與應用程式漏洞。** 惡意網站可能利用瀏覽器引擎的漏洞逃逸，系統隔離只能降低影響範圍，不能保證零風險。
- **用戶行為。** 登入真實帳戶、上傳含個人資料的文件、在照片裡拍到反射的螢幕，都會直接破壞匿名性。
- **硬件與韌體。** 被植入惡意韌體的裝置，可能從作業系統底下觀察你。
- **全域被動觀察者。** 如果對手能同時觀察大量網絡節點，流量關聯分析仍然可能奏效。

## 實測筆記 {#notes}

在隔離環境中測試時，我特別檢查了以下幾項：

1. **DNS 洩漏。** 在 Workstation 內嘗試直接查詢外部 DNS，確認請求確實被 Gateway 攔截或強制改道。
2. **時鐘與時區。** Tails 預設使用 UTC；Whonix 的時區設定則可能讓應用程式暴露本地位置。
3. **剪貼簿與檔案傳輸。** Whonix 透過受控通道複製文字，但仍要避免把敏感內容帶進工作站。
4. **資源用量。** Whonix 加上 Qubes 的記憶體需求明顯較高，建議至少 16GB 以上再考慮多網域配置。

{{< note type="tip" title="先從 Tails 開始" >}}
如果你只是想安全地瀏覽或處理一次性的敏感資料，Tails 的學習成本最低。若你需要長期、可重複的匿名工作環境，再投入時間設定 Whonix 或 Qubes-Whonix。
{{< /note >}}

---

> 工具能幫你縮小暴露面，但真正的匿名來自你對自己行為的理解。
