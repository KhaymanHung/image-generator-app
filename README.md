# 🎨 AI動漫圖片生成器

一個現代化的全端 Web 應用程式，讓您可以輸入關鍵字描述來生成 AI 動漫風格圖片。使用 PixAI 的專業動漫圖像生成 API，提供高品質的動漫、插畫風格圖片生成服務。

## ✨ 功能特色

- 🎌 **動漫風格 AI 圖片生成**: 使用 PixAI 專業動漫圖像生成 API
- 🎨 **動漫特化**: 專門優化動漫、插畫、漫畫風格圖片生成
- 🎯 **智能提示詞增強**: 自動增強描述以獲得更好的動漫風格結果
- 📱 **響應式設計**: 在各種設備上都有優秀的使用體驗
- 🔒 **安全防護**: 內容過濾和速率限制保護
- 💾 **圖片下載**: 一鍵下載生成的圖片
- 🎛️ **多種尺寸**: 支援正方形、橫向、直向三種尺寸
- 🔧 **模擬模式**: 在沒有 API 金鑰時也能體驗功能

## 🛠️ 技術架構

### 前端
- **React 18**: 現代化的 UI 框架
- **CSS3**: 漸層背景和動畫效果
- **Axios**: HTTP 請求處理
- **響應式設計**: 支援移動端和桌面端

### 後端
- **Node.js**: 服務器運行環境
- **Express.js**: Web 框架
- **PixAI API**: 專業動漫風格圖片生成
- **安全中間件**: Helmet、CORS、速率限制

## 🚀 快速開始

### 系統需求

- Node.js 16.0.0 或更高版本
- npm 8.0.0 或更高版本
- AI 圖片生成 API 金鑰（可選，沒有時會使用模擬模式）
  - 推薦：[Stability AI](https://beta.dreamstudio.ai/) - 專業動漫風格
  - 或：[OpenAI DALL-E 3](https://platform.openai.com/) - 通用圖片生成

### 安裝步驟

1. **下載專案**
   ```bash
   git clone <repository-url>
   cd image-generator-app
   ```

2. **安裝所有依賴**
   ```bash
   npm run install-all
   ```

3. **設定環境變數**
   ```bash
   cd backend
   cp .env.example .env
   ```
   
   編輯 `backend/.env` 檔案，填入您的 API 金鑰：
   
   **選項 1: 使用 Stability AI (推薦用於動漫風格)**
   ```env
   STABILITY_API_KEY=your_stability_api_key_here
   PORT=3001
   NODE_ENV=development
   FRONTEND_URL=http://localhost:3000
   ```
   
   **選項 2: 使用 OpenAI DALL-E 3**
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   PORT=3001
   NODE_ENV=development
   FRONTEND_URL=http://localhost:3000
   ```

4. **啟動開發伺服器**
   ```bash
   # 從根目錄啟動前端和後端
   npm run dev
   ```

   或分別啟動：
   ```bash
   # 啟動後端（在 backend 目錄）
   cd backend
   npm run dev

   # 啟動前端（在 frontend 目錄）
   cd frontend
   npm start
   ```

5. **開啟瀏覽器**
   
   前端: http://localhost:3000
   
   後端 API: http://localhost:3001

## 📖 使用指南

### 基本使用

1. 在輸入框中描述您想要的圖片
2. 點擊「🎨 生成圖片」按鈕
3. 等待 AI 生成圖片（通常需要 10-30 秒）
4. 查看生成的圖片並可選擇下載

### 提示詞建議

- **動漫風格描述**: 加入「動漫風格」、「插畫」、「漫畫風格」等關鍵詞
- **角色特徵**: 詳細描述角色的外貌、服裝、表情
- **背景場景**: 描述具體的場景如「櫻花樹下」、「未來都市」
- **畫風指定**: 可以指定如「賽璐珞風格」、「水彩插畫」、「數位繪畫」
- **情感氛圍**: 加入情感詞彙如「可愛」、「帥氣」、「溫馨」、「夢幻」

### 範例提示詞

```
一位有著粉色雙馬尾的可愛動漫少女，在櫻花樹下微笑，春天的陽光，溫馨動漫插畫風格
```

```
帥氣的動漫男性角色，穿著未來主義戰鬥服，站在霓虹燈閃爍的賽博朋克城市中，高品質數位插畫
```

```
Q版可愛動漫貓咪，大眼睛，在彩虹背景前玩耍，chibi風格，kawaii插畫
```

## 🎌 動漫風格特色

本應用專門針對動漫風格圖片生成進行優化：

### 支援的動漫風格
- **傳統動漫**: 日式動漫風格，清晰的線條和鮮豔色彩
- **Chibi/Q版**: 可愛的迷你角色風格
- **漫畫風格**: 黑白或彩色漫畫插畫
- **賽璐珞風格**: 經典的手繪動畫風格
- **現代數位插畫**: 高品質的數位動漫藝術

### 自動提示詞增強
系統會自動為您的描述添加動漫相關關鍵詞，包括：
- `anime style` - 動漫風格
- `digital art` - 數位藝術
- `high quality` - 高品質
- `detailed` - 詳細
- `beautiful illustration` - 美麗插畫

### 角色創作建議
- **角色特徵**: 詳細描述髮色、眼色、服裝風格
- **表情動作**: 描述角色的表情和姿態
- **背景環境**: 加入符合動漫風格的背景元素
- **特殊效果**: 可以添加光效、魔法效果等動漫常見元素

## 🔧 API 文檔

### 生成圖片

**POST** `/api/generate-image`

**請求體:**
```json
{
  "prompt": "動漫風格圖片描述",
  "size": "1024x1024",
  "quality": "standard"
}
```

**支援的尺寸:**
- `1024x1024` - 正方形（推薦）
- `1792x1024` - 橫向
- `1024x1792` - 直向

**支援的品質:**
- `standard` - 標準品質（推薦）
- `hd` - 高清品質

**回應:**
```json
{
  "success": true,
  "imageUrl": "生成的動漫圖片 URL",
  "prompt": "原始提示詞",
  "revisedPrompt": "增強後的提示詞",
  "size": "圖片尺寸",
  "style": "anime",
  "timestamp": "生成時間"
}
```

### 健康檢查

**GET** `/health`

檢查 API 服務狀態。

## 🔒 安全特性

- **智能提示詞增強**: 自動優化描述以提高生成成功率
- **速率限制**: 每 IP 15 分鐘最多 10 次請求
- **輸入驗證**: 嚴格的輸入格式和長度檢查
- **CORS 保護**: 僅允許授權的前端域名
- **Helmet 安全**: HTTP 安全頭部保護
- **藝術化處理**: 自動將提示詞轉換為更藝術化的描述

## 📁 專案結構

```
image-generator-app/
├── frontend/                 # React 前端應用
│   ├── public/              # 靜態資源
│   ├── src/
│   │   ├── components/      # React 組件
│   │   ├── App.js          # 主應用組件
│   │   ├── App.css         # 主樣式
│   │   └── index.js        # 應用入口
│   └── package.json        # 前端依賴
├── backend/                 # Node.js 後端 API
│   ├── routes/             # API 路由
│   ├── services/           # 業務邏輯服務
│   ├── middleware/         # 中間件
│   ├── server.js          # 伺服器入口
│   ├── .env.example       # 環境變數範例
│   └── package.json       # 後端依賴
├── package.json           # 根專案配置
└── README.md             # 專案說明
```

## 🎯 可用的 npm 指令

### 根目錄指令
```bash
npm run install-all    # 安裝所有依賴
npm run dev           # 同時啟動前後端開發伺服器
npm run start         # 同時啟動前後端生產伺服器
npm run build         # 建置前端應用
```

### 前端指令
```bash
cd frontend
npm start            # 啟動開發伺服器
npm run build        # 建置生產版本
npm test            # 執行測試
```

### 後端指令
```bash
cd backend
npm run dev         # 啟動開發伺服器（nodemon）
npm start          # 啟動生產伺服器
```

## 🔧 環境變數說明

| 變數名稱 | 說明 | 預設值 |
|---------|------|--------|
| `PIXAI_API_KEY` | PixAI API 金鑰 | 無（必須設定） |
| `PORT` | 後端伺服器端口 | 3001 |
| `NODE_ENV` | 運行環境 | development |
| `FRONTEND_URL` | 前端 URL（CORS 用） | http://localhost:3000 |
| `RATE_LIMIT_WINDOW_MS` | 速率限制時間窗口（毫秒） | 900000 |
| `RATE_LIMIT_MAX_REQUESTS` | 速率限制最大請求數 | 10 |
| `LOG_LEVEL` | 日誌等級 | info |

## 🆘 常見問題

### Q: 如何取得 AI 圖片生成 API 金鑰？

**方案 1: Stability AI (推薦用於動漫風格)**
1. 前往 [DreamStudio](https://beta.dreamstudio.ai/)
2. 註冊帳號並驗證電子郵件
3. 前往 Account > API Keys
4. 創建新的 API 金鑰
5. 複製金鑰並設定到 `STABILITY_API_KEY`

**方案 2: OpenAI DALL-E 3**
1. 前往 [OpenAI Platform](https://platform.openai.com/)
2. 註冊帳號並完成驗證
3. 前往 API Keys 頁面
4. 創建新的 API 金鑰
5. 複製金鑰並設定到 `OPENAI_API_KEY`

### Q: 沒有 API 金鑰可以使用嗎？
A: 可以！應用會自動進入模擬模式，使用佔位圖片展示功能。

### Q: 如何避免內容被審查？
A: 系統已經內建了多種優化策略：
- 自動將描述轉換為更藝術化的表達
- 添加「概念藝術」、「角色設計」等專業詞彙
- 使用「專業插畫」、「數位藝術」等描述
- Stability AI 設定較寬鬆的安全容忍度
- 如果生成失敗，嘗試重新表述您的描述

### Q: 為什麼生成圖片失敗？
A: 請檢查：
- PixAI API 金鑰是否正確設定
- 描述是否符合內容政策
- 網路連線是否正常
- 是否超過 API 使用限制
- 提示詞是否適合動漫風格生成

### Q: 為什麼前端啟動時出現 "Invalid options object" 錯誤？
A: 這是由於 react-scripts 5.0.1 版本與新版 webpack-dev-server 的兼容性問題。解決方案：

1. **檢查 `frontend/.env` 文件**：
   ```env
   SKIP_PREFLIGHT_CHECK=true
   DANGEROUSLY_DISABLE_HOST_CHECK=true
   WDS_SOCKET_HOST=localhost
   ```

2. **如果問題持續**，嘗試以下步驟：
   ```bash
   cd frontend
   npm cache clean --force
   rm -rf node_modules package-lock.json
   npm install
   npm start
   ```

3. **最後的解決方案**：
   - 將 react-scripts 升級到最新版本
   - 或使用 `npx create-react-app@latest` 重新創建前端項目

### Q: 如何修改圖片生成參數？
A: 在 `backend/services/imageService.js` 中修改 PixAI API 參數，如模型、步驟數、CFG 比例等。

## 🔧 故障排除

### 開發環境問題

1. **Node.js 未安裝**：
   ```bash
   # 下載並安裝 Node.js 16.0.0 或更高版本
   # https://nodejs.org/
   ```

2. **依賴安裝失敗**：
   ```bash
   # 清除 npm 快取
   npm cache clean --force
   
   # 刪除 node_modules 重新安裝
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **前端啟動錯誤（Invalid options object）**：
   
   這是 react-scripts 5.0.1 與 webpack-dev-server 的兼容性問題：
   
   ```bash
   # 方法 1: 檢查環境配置
   # 確認 frontend/.env 文件包含以下設定：
   echo SKIP_PREFLIGHT_CHECK=true >> frontend/.env
   echo DANGEROUSLY_DISABLE_HOST_CHECK=true >> frontend/.env
   echo WDS_SOCKET_HOST=localhost >> frontend/.env
   
   # 方法 2: 清除快取重新安裝
   cd frontend
   npm cache clean --force
   del node_modules /s /q
   del package-lock.json
   npm install
   
   # 方法 3: 升級 react-scripts (推薦)
   npm install react-scripts@latest
   ```

4. **後端 API 連線失敗**：
   - 確認後端伺服器是否正在運行
   - 檢查端口 3001 是否被其他程式佔用
   - 確認防火牆設定允許 localhost:3001

## 🤝 貢獻指南

1. Fork 本專案
2. 創建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 開啟 Pull Request

## 📄 授權條款

本專案採用 MIT 授權條款 - 詳見 [LICENSE](LICENSE) 檔案。

## 🙏 致謝

- [PixAI](https://pixai.art/) - 提供專業的動漫風格圖像生成 API
- [React](https://reactjs.org/) - 優秀的前端框架
- [Express.js](https://expressjs.com/) - 簡潔的後端框架

---

**🎉 開始創造您的 AI 動漫藝術作品吧！**