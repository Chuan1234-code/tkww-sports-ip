# 大公文匯體育 IP 項目策劃書

靜態單頁網頁原型，採用數碼體育雜誌式視覺語言。現有版本已完成 P01 至 P04 的內容與視覺，其餘章節仍為待補充狀態。

## 本地預覽

在項目目錄啟動任意靜態檔案伺服器：

```bash
cd /Users/chuan/dagongwenhui-sports-ip
python3 -m http.server 4174
```

然後瀏覽 [http://localhost:4174](http://localhost:4174)。

## 檔案說明

- `index.html`：頁面結構與章節內容
- `styles.css`：顏色、字體、版式、響應式與動效
- `script.js`：導覽、閱讀進度、滾動出現與內容說明彈窗
- `assets/images/`：現有版本使用的體育攝影佔位素材
- `assets/favicon.svg`：網站圖示

## 修改方式

1. 在 `index.html` 中替換章節文案、佔位欄位和圖片說明。
2. 在 `styles.css` 頂部的 `:root` 中統一調整顏色、字體和頁面間距。
3. 正式圖片可放入 `assets/images/`，再同步修改 `img` 的 `src`、`alt`、`width` 與 `height`。
4. 賽事資料補充前，應核對官方賽程來源，並同時更新日期、地點和內容節點欄位。

## 佔位影像來源

現有圖片來自 Unsplash，僅用於版式原型。正式發佈前請替換為已確認授權的項目素材。

- `hero-track.jpg`：https://unsplash.com/photos/ffe607ba8211
- `basketball.jpg`：https://unsplash.com/photos/68e109498ffc
- `football.jpg`：https://unsplash.com/photos/27f3bade9f55
- `swimming.jpg`：https://unsplash.com/photos/4c1017266635
- `stadium.jpg`：https://unsplash.com/photos/d647f0596c20
- `runner.jpg`：https://unsplash.com/photos/db6ffd4facb5

P02 圖片由項目方提供，來源文件夾為 `Documents/策划书图片/`：

- `p02-nation-team-china.jpg`：原檔「2-體育強國建設.jpg」
- `p02-hong-kong-kaitak.webp`：原檔「2-體育盛事與產業發展.jpg.webp」
- `p02-greater-bay-area.jpg`：原檔「2-跨地域協同.jpg」

P03 內地案例圖片由項目方提供：

- `p03-kemuji-diptych.jpg`：由「3-克母雞梗圖.jpg」及「3-克母雞2.jpg」並排合成
- `p03-tennis-bendou.png`：原檔「3-网球笨豆.png」
- `p03-track-talk.png`：原檔「3-田径说一哈.png」
- `p03-rollingnut.png`：原檔「3-翻滚坚果.png」

P03 海外案例暫用各 YouTube 官方頻道頭像作原型展示；公開帳號及頻道連結待逐項核實後加入。

P04 的【綜合體育現場照片】目前為視覺佔位，正式製作時應替換為已確認授權的綜合體育新聞攝影。

## 部署

項目不依賴建置工具。將整個目錄上載到 GitHub 儲存庫，並在 GitHub Pages 中選擇靜態檔案所在的發佈分支或目錄即可。
