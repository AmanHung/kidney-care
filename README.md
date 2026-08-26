# 保腎護心助理

「保腎護心助理」是衛生福利部豐原醫院藥事衛教網站，提供慢性腎臟病、糖尿病與心衰竭相關的風險認識、用藥、飲食、測驗及諮詢入口。網站採高齡友善的任務首頁、自動沿用裝置內既有基本資料，並保留 CKD 風險矩陣與 2 年／5 年洗腎風險衛教估算卡。

## 網站

- 正式網站：https://amanhung.github.io/kidney-care/
- 語言：繁體中文、英文、印尼文、越南文
- 部署：GitHub Pages，`main` 分支根目錄

## 重要說明

- 本站內容僅供健康教育與就醫溝通參考，不提供診斷、處方或個別化醫療決策。
- KFRE 僅在 CKD G3～G5 範圍提供衛教估算；臨床使用須由醫療人員以經驗證工具及完整資料確認。
- 使用者輸入資料僅儲存在目前瀏覽器的 `localStorage`，使用者可由首頁清除。
- 網站使用第三方 Busuanzi 服務統計瀏覽次數。

## 主要參考資料

- [KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of CKD](https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf)
- [Tangri et al. A Predictive Model for Progression of Chronic Kidney Disease to Kidney Failure](https://doi.org/10.1001/jama.2011.451)

## 維護方式

四個語言頁面目前仍各自保留版面與互動邏輯。修改風險計算、用藥建議或資料保存規則時，須同步檢查：

- `index.html`
- `en.html`
- `id.html`
- `vn.html`

共用的鍵盤操作與安全連結處理由 `accessibility.js` 提供，共用補充樣式位於 `site-common.css`。首頁與裝置暫存流程由 `patient-home.js` 與 `patient-home.css` 提供。
