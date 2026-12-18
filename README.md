# LitheTab 1.3.1

## 繁體中文

### 安裝步驟
1. 下載並解壓縮 LitheTab ZIP 檔。
2. 在 Chrome 網址列開啟 `chrome://extensions`。
3. 開啟右上角「開發人員模式」。
4. 按「載入未封裝項目」，選取含有 `manifest.json` 的 LitheTab 資料夾。
5. 開啟新分頁即可使用。若更新版本，回到擴充功能頁面按 LitheTab 卡片上的重新載入按鈕。

### 使用說明
- **時鐘與搜尋**：快速設定可顯示／隱藏時鐘、日期及搜尋框；選擇 12/24 小時、纖細／粗體／數位鐘字型，以及搜尋框上方或右方的位置。搜尋支援 Google、Bing、DuckDuckGo。
- **排列**：自動模式依可用寬度排列捷徑；手動模式指定每列數量。可調最大寬度、左右邊界、ICON 大小和間距。
- **捷徑**：按「+新增連結」逐筆新增，或用「批次新增連結」貼上網址；使用 `[網址] 顯示名稱` 格式可保留完整網址與名稱。可拖曳排序或拖到分類按鈕加入分類、右鍵編輯／刪除／複製網址／移動分類。右鍵空白處可新增捷徑或開啟設定。
- **ICON**：嘗試載入網站 `/favicon.ico`；可在編輯捷徑時上傳自訂圖示。未取得圖示時顯示名稱首字母。自訂圖示會隨 JSON 備份匯出。
- **分類**：新增、改名、排序或刪除分類；同一個 ICON 連結可同時存在於多個分類。編輯連結或在右鍵選單勾選分類，也可直接將 ICON 拖曳到已建立的分類按鈕上加入該分類，原有分類會保留。
- **外觀與背景**：可切換透明 ICON 背板、純色或本機圖片背景。圖片匯入 IndexedDB；支援手動／隨機／載入頁面時檢查定時切換、亮度、模糊和鎖定背景。
- **備份**：可匯出捷徑 TXT、完整 JSON 備份，並在匯入前確認覆蓋。JSON 包含設定、捷徑、自訂 ICON、分類及背景圖。匯入到另一台電腦時，選取備份 JSON 即可還原。
- **大量刪除**：快速設定內可刪除其他所有捷徑並保留清單第一個捷徑；執行前會再次確認。

## English

### Installation
1. Download and extract the LitheTab ZIP archive.
2. Open `chrome://extensions` in Chrome.
3. Enable **Developer mode**.
4. Click **Load unpacked** and select the LitheTab folder containing `manifest.json`.
5. Open a new tab to use LitheTab. To update, return to the Extensions page and click the reload icon on the LitheTab card.

### Usage
- **Clock and search**: Toggle the clock, date, and search box in Quick Settings. Choose 12/24-hour time, light/bold/digital clock styling, and place the clock above or to the right of the search box. Search supports Google, Bing, and DuckDuckGo.
- **Layout**: Auto mode lays shortcuts out for the available width. Manual mode sets the number of shortcuts per row. Adjust maximum width, side margins, icon size, and spacing.
- **Shortcuts**: Use +新增連結 to add entries individually or 批次新增連結 to paste a list. Use `[URL] Display name` to preserve names and full URLs. Drag to reorder or drop a link onto a category button to add that category. Right-click a shortcut to edit, delete, copy its URL, or change its categories. Right-click empty space for shortcut and settings actions.
- **Icons**: LitheTab tries the site's `/favicon.ico`. You can upload a custom icon when editing a shortcut. If no icon loads, the shortcut's initial is shown. Custom icons are included in JSON backups.
- **Categories**: Add, rename, reorder, or delete categories. A link icon can belong to multiple categories at once. Select categories in the editor or context menu, or drag the icon directly onto an existing category button to add it while keeping its other categories.
- **Appearance and backgrounds**: Choose transparent icon backing and a solid-color or local image background. Images are stored in IndexedDB. Background controls include manual/random rotation, interval checks when a new tab opens, brightness, blur, and lock.
- **Backup**: Export shortcut TXT or a full JSON backup, and confirm before importing over current data. JSON includes settings, shortcuts, custom icons, categories, and background images. Import the JSON on another computer to restore.
- **Bulk deletion**: Quick Settings can remove every shortcut except the first one, with a confirmation prompt.

LitheTab requests only the Chrome `storage` permission. Site favicons are loaded directly from shortcut sites when available.



### 批次新增連結格式
每行填寫一個連結，方括號內填網址，空格後填連結名稱。可先在其他文件中編輯，再一次貼入批次新增視窗。

```text
[https://www.google.com] Google
[https://www.youtube.com/] YouTube
```

### Batch link format
Enter one link per line. Put the URL inside square brackets and the display name after a space. You can prepare the list in another document and paste it into the batch dialog.

```text
[https://www.google.com] Google
[https://www.youtube.com/] YouTube
```



### 多重分類
編輯連結時可勾選多個分類，也可在右鍵選單勾選或取消分類。拖到分類按鈕會加入該分類，原有分類會保留。拖到「未分類」會清除所有分類。批次新增時可用 Ctrl 或 Shift 選取多個分類。

### Multiple categories
Select multiple categories in the link editor or toggle them in the context menu. Dropping a link onto a category adds it while retaining existing categories. Dropping onto Unclassified clears all categories. Use Ctrl or Shift to select multiple categories in Bulk Add.


### 設定預設主頁
在分類按鈕上按右鍵，選擇「設為預設主頁」。下次開啟新分頁時會顯示該分類。星號標示目前的預設主頁。右鍵「全部」可恢復顯示全部連結。刪除預設分類時會恢復為「全部」。

### Default home category
Right-click a category button and choose Set as default home. New tabs open that category. A star marks the current default. Right-click All to restore the full list. Deleting the default category restores All.


左右內邊界會在捷徑區域最大寬度內縮排內容。窄螢幕上會限制內邊界以保留可用空間。
Side padding insets content within the maximum shortcut area width. On narrow screens it is capped to preserve usable space.


