# AGENTS.md — 匿名網絡社群@anoy.net（Hugo）

本文件提供 AI 代理與開發者在本專案工作時的必要資訊。使用者全域規則（`~/.config/opencode/AGENTS.md` 等）仍然適用；以下為本專案的補充細節。

## 1. 專案定位

- **匿名網絡社群@anoy.net** 是一個聚焦 **匿名技術、OSINT、網絡空間** 的技術交流社群與前沿資訊站。
- 網站內容分為三大類型：**文章**（`content/posts/`，情報與技術分析）、**項目**（`content/projects/`，透過 GitHub 開源發佈；front matter 連結 repo／releases／授權）與**活動**（`content/events/`，線上／實體聚會；front matter 設定 eventStart／eventEnd／venue／format／registration 等）。
- 內容為 **新聞／情報／技術分析**，不是情感聊天論壇，也不是匿名發文平台 Demo。
- 語言：網站文案、文章、UI 一律使用 **繁體中文（zh-Hant）**；程式碼識別字用英文，註解可混用中文。
- 技術：Hugo **0.148.1 extended**、自訂主題 `themes/anoy`、原生 JavaScript、純 CSS、無 npm 依賴。
- 部署：GitHub Pages（GitHub Actions），支援專案站子路徑 `/<repo>/` 與自訂網域。

## 2. 快速指令

```bash
# 開發預覽（預設 http://localhost:1313/anoy/）
hugo server -D

# 開發預覽並掛在根路徑（http://localhost:1313/）
hugo server -D --port 1313 --bind 127.0.0.1 --baseURL "http://localhost:1313/"

# 正式建置（輸出到 public/）
hugo --gc --minify

# 驗證專案站子路徑（建議輸出到 /tmp 避免污染工作區）
hugo --gc --minify --baseURL "https://user.github.io/anoy/" --destination /tmp/opencode/anoy-check
```

- 本機 Hugo 版本：`v0.148.1+extended`。
- `public/`、`resources/`、`.hugo_build.lock` 為產生物，已列在 `.gitignore`，不要提交。
- **不要在 `hugo server` 執行期間刪除 `public/` 或 `resources/`**，會讓執行中的伺服器回 404；先停伺服器、清理、再重啟。

## 3. 目錄與責任

```text
hugo.toml                      全站設定、選單、params（stats / seo / giscus）
data/boards.yaml               六個技術版塊設定（name 必須等於文章 categories）
content/
  _index.md                    首頁 front matter
  about.md                     關於 Anoy（eyebrow 在 front matter）
  guidelines.md                社群守則（錨點 #beliefs #rules #exchange #privacy #disclosure #report #join）
  search.md                    搜尋頁（layout: search、noindex、sitemap.disable）
  categories/_index.md         技術版塊總覽頁的 title / description
  tags/_index.md               標籤總覽頁的 title / description
  posts/_index.md              最新情報列表頁
  posts/*.md                   文章（目前 8 篇情報）
  projects/_index.md           開源項目列表頁
  projects/*.md                項目（GitHub 開源發佈；example-project.md 為 draft 示範）
  events/_index.md             活動列表頁
  events/*.md                  活動（example-event.md 為 draft 示範）
archetypes/default.md          新文章範本（categories 預設 "匿名技術"）
archetypes/projects.md         新項目範本（repo／releases／license 等欄位）
archetypes/events.md           新活動範本（eventStart／eventEnd／venue／registration 等欄位）
themes/anoy/
  assets/css/main.css          全站樣式（CSS 自訂屬性 token 在檔案頂部）
  assets/js/main.js            全站互動（無框架，功能以 safe() 包裹）
  assets/icons/*.svg           圖示（由 partial "icon.html" 內嵌）
  static/fonts/                自託管字型 Bricolage Grotesque + Geist Mono（OFL）
  static/images/               og-cover.png、apple-touch-icon.png、icon-192/512.png、diagrams/
  static/favicon.svg
  static/site.webmanifest      PWA manifest
  layouts/
    baseof.html                外框：header / main / footer / toast / script
    home.html                  首頁（Hero、最新文章卡片、開源項目、活動、版塊、熱門討論、情報方法、CTA）
    home.json.json             搜尋索引（/index.json）
    list.html                  Section 列表（/posts/；/projects/ 與 /events/ 分別由 partial project-list、event-list 處理）
    term.html                  分類／標籤詞條頁（/categories/<term>/、/tags/<term>/）
    taxonomy.html              分類／標籤總覽（/categories/、/tags/）
    single.html                文章頁 + 一般頁面 + 搜尋頁入口（依 layout 分支；Hugo 0.148 扁平模板命名）
    partials/                  head、schema、header、footer、share、post-row、related-card、project-card、project-list、project-single、event-card、event-list、event-single 等
    shortcodes/note.html       提示方塊 {{< note type="tip|warn|note" >}}
    shortcodes/figure.html     圖說圖片 {{< figure src="..." caption="..." >}}
    _markup/render-link.html   內部絕對連結自動加站點子路徑
    _markup/render-image.html  圖片：子路徑 + lazy loading + alt/title
    robots.txt                 Sitemap 絕對網址
    404.html
.github/workflows/deploy.yml   GitHub Pages 部署（gh-pages 分支觸發）
.github/workflows/pr-auto-merge.yml  對 gh-pages 的 PR 建置成功後自動 squash 合併
README.md                      使用者導向的完整說明
```

## 4. 內容與資料編輯規則

- **版塊名稱**：`data/boards.yaml` 的 `name` 必須與文章 front matter `categories` 的第一個值完全相同（包含空格與大小寫）。
- **版塊圖示**：`icon` 值是 `themes/anoy/assets/icons/<name>.svg` 的檔名（目前使用 `fingerprint`、`radar`、`globe`、`key`、`bug`、`terminal`）。
- **文章 front matter**：`title`、`date`、`categories`、`tags`、`author`（匿名代號，如 `cipher_owl #7F3A`）、`replies`、`featured`、`description`；SEO 可選 `image`、`imageAlt`、`imageWidth`、`imageHeight`；`noindex: true` 可排除索引。
- **項目 front matter**（`content/projects/`，`hugo new content projects/<slug>.md`）：`title`、`date`、`draft`、`tagline`、`description`、`repo`（GitHub 儲存庫）、`releases`、`homepage`、`license`、`language`、`version`、`status`、`platforms`（陣列）、`tags`、`featured`。項目頁由 `partial "project-single.html"` 產生：上方為 GitHub／Release 按鈕，右側列出項目資訊，下方為 Markdown 內容；`schema.html` 會輸出 `SoftwareSourceCode` 結構化資料。`content/projects/example-project.md` 是 `draft: true` 的本機示範，不會進入生產建置；正式項目請建立新檔案並把 `draft` 設為 `false`。`params.github` 控制首頁與列表空狀態的 GitHub 組織連結（預設 `https://github.com/anoynet`）。
- **活動 front matter**（`content/events/`，`hugo new content events/<slug>.md`）：`title`、`date`（發佈日期）、`draft`、`tagline`、`description`、`eventStart`、`eventEnd`、`venue`、`format`（`線上`／`實體`／`混合`）、`price`、`registration`、`status`、`organizer`、`tags`、`featured`。活動頁由 `partial "event-single.html"` 產生，列表與首頁使用 `event-card.html`；`schema.html` 會輸出 `Event` 結構化資料（含 startDate／endDate／location／eventAttendanceMode）。`content/events/example-event.md` 是 `draft: true` 的本機示範，不會進入生產建置。
- **日期**：Hugo 預設不建置未來日期的文章（`buildFuture = false`）。新增文章時 `date` 必須早於建置當下，或測試時加 `--buildFuture`。
- **頁面標題**：`/categories/` 與 `/tags/` 的標題由 `content/categories/_index.md`、`content/tags/_index.md` 覆寫，不要改回讓 Hugo 自動產生 `Categories`／`Tags`。
- **`content/` 下以 `_` 開頭的資料夾會被 Hugo 忽略**（例如 `_test/` 不會被建置）。
- 新增提示方塊：`{{< note type="tip" title="..." >}}...{{< /note >}}`，`type` 可為 `note`、`tip`、`warn`。
- 文章內文圖片：
  - Page Bundle（推薦）：`content/posts/<slug>/index.md` + 同層圖片，Markdown 用相對路徑 `![alt](pic.png)`。
  - 靜態圖片：放在 `static/images/` 或主題 `themes/anoy/static/images/`，Markdown 用 `![alt](/images/pic.png)`，render hook 會自動補站點子路徑。
  - 需圖說時用 `{{< figure src="..." alt="..." caption="..." >}}`；範例見 `content/posts/tails-vs-whonix.md`。
  - front matter 的 `image:` 僅用於 Open Graph 分享卡片，與內文插圖無關。
- 文章內程式碼：使用三個反引號加語言代號（Chroma 高亮，`hugo.toml` → `[markup.highlight]`，目前 `style = "github-dark"`、`noClasses = true`）；行內用單個反引號。

## 5. Hugo 0.148 模板注意事項（必讀）

1. **`relURL` / `absURL` 不會為開頭帶 `/` 的路徑補上 `baseURL` 子路徑。**
   - 正確：`{{ "posts/" | relURL }}` → `/anoy/posts/`
   - 正確：`{{ site.Home.RelPermalink }}`（首頁）、`{{ .RelPermalink }}`、`{{ .Permalink }}`
   - 錯誤：`{{ "/posts/" | relURL }}` → `/posts/`（在專案站會 404）
   - Markdown 內的 `[text](/path/)`、`![alt](/images/x.png)` 由 `_markup/render-link.html`、`_markup/render-image.html` 自動處理。
2. **分類／標籤頁模板命名**：Hugo 0.148 扁平模板系統中，`taxonomy.html` 是總覽頁（`/categories/`），`term.html` 是詞條頁（`/categories/<term>/`）。不要用舊版 `_default/terms.html`、`_default/taxonomy.html` 邏輯。
3. **分類計數不要用 `index site.Taxonomies.categories $name`**：含空格或大寫的名稱（如 `OSINT 情報`）在 taxonomy key 會被正規化為 `osint-情報`，查不到。改用：
   ```go-html-template
   {{ with site.GetPage (printf "/categories/%s" $board.name) }}{{ len .Pages }}{{ end }}
   ```
   （`home.html`、`taxonomy.html`、`partials/filter-bar.html` 已採此寫法；`partials/category-url.html`、`tag-url.html` 同理。）
4. **`first N` 遇到 nil slice 會報錯**（例如頁面沒有 `tags`）。先用 `{{ with .Params.tags }}{{ range first 2 . }}...{{ end }}{{ end }}` 包起來。
5. **分享連結不要用 `urlquery` 直接內插進 `href`**：Go 模板會在 URL 屬性再次轉義造成雙重編碼。使用 `querify` 產生查詢字串，再以 `safeURL` 輸出（見 `partials/share.html`）。
6. **JSON-LD**：`partials/schema.html` 用 `dict` 組裝後 `jsonify | safeJS` 輸出 `@graph`（Organization、WebSite + SearchAction、BreadcrumbList、NewsArticle／WebPage／CollectionPage／AboutPage／SearchResultsPage）。修改後務必用 `json.loads` 驗證每個頁面的 `<script type="application/ld+json">`。
7. **頁面類型判斷**：`single.html` 以 `eq .Layout "search"` 分流搜尋頁，`eq .Section "posts"` 分流文章；一般頁面（about、guidelines）走頁面版面。404 的自動 noindex 依 `.Kind == "404"`。
8. **`content/search.md`** 設有 `layout: search`、`url: /search/`、`noindex: true`、`sitemap.disable: true`；保持這些設定，避免搜尋頁被索引。

## 6. 樣式與腳本慣例

- CSS token 集中在 `themes/anoy/assets/css/main.css` 頂部 `:root` / `html[data-theme="dark"]` / `html[data-theme="light"]`，檔案末尾的 **CYBER UI LAYER** 覆寫賽博風格視覺並定義 `--cyan`、`--cyan-soft`、`--cyan-line`、`--scanline` 等 token；改顏色、間距、圓角優先改這兩處 token。
- 主題切換靠 `data-theme` 與 inline script（`head.html`）避免閃爍；圖示用 `.theme-toggle__sun` / `.theme-toggle__moon` 切換。
- 響應式斷點：1080 / 1024 / 980 / 960 / 900 / 760 / 640 / 480 px；改版面後要檢查桌面（1440）、平板（820）、手機（390）皆無橫向溢出。
- 所有動態效果尊重 `prefers-reduced-motion`；`.reveal` 進場由 `IntersectionObserver` 加 `.is-visible`，截圖或測試時可手動加上。
- `main.js` 功能函式：`initTheme`、`initScroll`（header 狀態＋閱讀進度）、`initMobileNav`、`initReveal`、`initIdentityCard`（OPSEC 配置卡洗牌）、`initCopy`、`initNativeShare`、`initTocSpy`、`initSearch`、`initGiscus`。全部以 `safe()` 呼叫，新增功能請比照。
- 搜尋索引由 `layouts/home.json.json` 產生（文章、已發佈項目與活動；欄位：`title`、`url`、`summary`、`date`、`categories`、`tags`、`author`、`content`）；`initSearch` 前端比對 `contentLower`，改索引欄位時同步更新 JS。
- 圖示以 `partial "icon.html" (dict "name" "search")` 使用；新增圖示請在 `themes/anoy/assets/icons/` 加入同名 SVG（24×24、`stroke="currentColor"`、`stroke-width="1.8"`、round caps）。
- 新增圖片／OG 素材放在 `themes/anoy/static/images/`；OG 封面為 1200×630 PNG、`apple-touch-icon.png` 180×180、`icon-192.png`、`icon-512.png`。品牌文案變更時記得同步重製這些點陣圖。

## 7. 功能位置速查

| 功能 | 位置 |
| --- | --- |
| SEO／Open Graph／Twitter Card | `layouts/partials/head.html` |
| JSON-LD 結構化資料 | `layouts/partials/schema.html` |
| 文章分享列（X／FB／LINE／複製／原生分享） | `layouts/partials/share.html` + `main.js` `initNativeShare` |
| 首頁 | `layouts/home.html` |
| 開源項目列表／項目頁 | `layouts/partials/project-list.html`、`project-single.html`、`project-card.html` |
| 活動列表／活動頁 | `layouts/partials/event-list.html`、`event-single.html`、`event-card.html` |
| 文章頁／一般頁 | `layouts/single.html` |
| 列表、版塊、標籤 | `layouts/list.html`、`term.html`、`taxonomy.html` |
| 搜尋頁 UI | `layouts/partials/search-page.html` + `initSearch` |
| 留言（Giscus 選填） | `layouts/partials/comments.html` + `initGiscus` |
| 提示方塊／圖說 | `layouts/shortcodes/note.html`、`figure.html` |
| 全站參數 | `hugo.toml`：`params.description`、`tagline`、`stats`、`seo`、`giscus`、`github`、`pagination.pagerSize`、`menus.main` |
| 部署 | `.github/workflows/deploy.yml`（Hugo `0.148.1` extended；`configure-pages` 提供 `base_url`） |
| 使用說明 | `README.md` |

## 8. 部署注意

- 分支配置：`main` 僅保留 `README.md` 與 `LICENSE`；網站原始碼、內容與 workflow 都在 `gh-pages` 分支。
- Workflow 只在 `gh-pages` 分支 push 或手動 `workflow_dispatch` 觸發；請勿把網站原始碼放回 `main`。
- PR 自動化合併：`.github/workflows/pr-auto-merge.yml` 會對所有指向 `gh-pages` 的 PR 執行 Hugo 建置，成功後以 `gh pr merge --squash --delete-branch` 自動合併（僅限同倉庫、非 draft 的 PR；fork 的 PR 只跑建置、不會自動合併）。合併後因 `GITHUB_TOKEN` 產生的 push 不會觸發其他 workflow，workflow 會再以 `gh workflow run deploy.yml --ref gh-pages` 派送部署（需要 job 的 `actions: write` 權限）。
- 若自動合併失敗，先檢查 **Settings → Actions → General → Workflow permissions** 是否允許 workflow 取得 write 權限，或 `gh-pages` 是否有分支保護規則；可改為手動合併一次。
- GitHub Pages 的 Source 必須設為 **GitHub Actions**（不要選「Deploy from a branch → gh-pages」，否則會直接發佈未建置的原始碼）。
- `hugo.toml` 的 `baseURL`（`https://anoy.net/`）僅本機／預設用；CI 會以 `--baseURL "${{ steps.pages.outputs.base_url }}/"` 覆寫，勿在模板硬編站點網址。
- Pinned Actions：`actions/checkout@v7`、`actions/configure-pages@v6`、`actions/upload-pages-artifact@v5`、`actions/deploy-pages@v5`；Hugo `0.148.1` extended 由 workflow 直接從官方 GitHub Release 下載（不使用第三方 Hugo action）。升級前先確認 Pages 行為與 `base_url` 輸出格式。
- 組織若設定 Actions allowlist（例如只允許 `anoynet/*`），即使是 GitHub 官方 `actions/*` 也會被擋下，workflow 會以 `startup_failure` 結束；需在 Organization Settings → Actions → General 允許 GitHub 建立的 actions（或全部）。
- 自訂網域由 Pages 設定管理，資安政策／隱私連結請維持指向站內既有頁面與錨點（`guidelines` 的 `#beliefs`、`#privacy`、`#report`、`#join` 等）。

## 9. 驗證清單（每次變更後）

目前 repo 未內建自動化測試；開發時曾以 Playwright + 本機 HTTP 伺服器驗證（腳本在 `/tmp/opencode/pw`，不進版控）。至少完成：

1. `hugo --gc --minify` 無 ERROR／WARN；Pages 數與預期一致（8 篇文章、無已發佈項目與活動 → 約 95 pages）。
2. 首頁、`/posts/`、`/posts/page/2/`、文章頁、`/projects/`（本機另有 draft 示範項目頁 `/projects/example-project/`）、`/events/`（本機另有 draft 示範活動頁 `/events/example-event/`）、`/categories/`、各版塊頁（含 `osint-情報`）、`/tags/`、`/about/`、`/guidelines/`、`/search/`、`/404.html` 均為 200。
3. 站內連結與資源（CSS、字型、圖片、icon、manifest、robots.txt、sitemap.xml、index.json）無 404；所有內部連結都帶站點子路徑。
4. 互動：主題切換＋reload 持久化、手機選單開關／Esc、搜尋篩選＋高亮＋空狀態＋`?q=`、分頁、複製連結、分享連結單次編碼（不得含 `%253A`）、文章目錄滾動高亮。
5. SEO：文章頁 canonical、`og:type=article`、`og:image` 與尺寸／alt、`article:section`、Twitter Card；JSON-LD 可被 `json.loads` 解析且含 `Organization`、`WebSite`、`BreadcrumbList`、`NewsArticle`；搜尋頁與 404 為 `noindex`；sitemap 不含 `/search/`。
6. 版面：桌面 1440、平板 820、手機 390 無橫向溢出；深色與淺色主題的對比與截圖正常。
7. 瀏覽器 console 無錯誤、無失敗網路請求。

截圖可用 Playwright（`chromium.launch({ executablePath: ~/.cache/ms-playwright/chromium-*/chrome-linux64/chrome })`）或 `hugo server` 手動檢查；`.reveal` 元素在截圖前可先加上 `is-visible` 並停用過渡。

## 10. 變更邊界與風格

- 保持 **零 npm 依賴、零外部 CDN**（Giscus 僅在 `params.giscus` 設定後載入）。不要為了小功能引入前端框架或第三方追蹤腳本。
- 優先使用現有 token、partials、icon partial 與 `safe()` 包裝；不要大規模重排 CSS 或改動目錄結構。
- 文案維持技術情報站語氣：精確、可驗證、避免浮誇行銷詞；不要回到情感論壇或「匿名樹洞」風格。
- 新增外部連結（文章內）請使用 `rel="noopener"` 等安全屬性（Markdown render hook 目前只處理內部連結加前綴；若需全站外部連結屬性可擴充 `render-link.html`）。
- 修改使用者可見文案、設定鍵、front matter 欄位時，同步更新 `README.md`（及必要時本文件）。
- Git 分支：`main` 只保留 `README.md` 與 `LICENSE`；日常開發在 `gh-pages` 的分支上提交（不直接提交 `main` 或共享的 `gh-pages`，遵循使用者全域規則與 Conventional Commits），且不要提交 `public/`、`resources/`、`.hugo_build.lock`。
