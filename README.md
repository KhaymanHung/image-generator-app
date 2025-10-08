# 🎨 AI圖片生成器

一個現代化的全端 Web 應用程式，讓您可以輸入關鍵字描述來生成 AI 圖片。使用 OpenAI 的 DALL-E 3 模型，提供高品質的圖片生成服務。

## ✨ 功能特色

- 🖼️ **AI 圖片生成**: 使用 OpenAI DALL-E 3 生成高品質圖片
- 🎯 **智能提示詞**: 自動增強描述以獲得更好的結果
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
- **OpenAI API**: DALL-E 3 圖片生成
- **安全中間件**: Helmet、CORS、速率限制

## 🚀 快速開始

### 系統需求

- Node.js 16.0.0 或更高版本
- npm 8.0.0 或更高版本
- OpenAI API 金鑰（可選，沒有時會使用模擬模式）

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
   
   編輯 `backend/.env` 檔案，填入您的 OpenAI API 金鑰：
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

- **詳細描述**: 提供具體的場景、物件、顏色等細節
- **風格指定**: 可以指定如「油畫風格」、「卡通風格」、「寫實攝影」
- **情感描述**: 加入情感詞彙如「溫馨」、「神秘」、「夢幻」
- **光線效果**: 描述光線如「夕陽西下」、「柔和燈光」

### 範例提示詞

```
一隻橘色的小貓咪在櫻花樹下玩耍，春天的陽光灑在粉色花瓣上，溫馨可愛的插畫風格
```

```
未來主義的城市天際線，霓虹燈閃爍，飛行汽車穿梭其間，賽博朋克風格，高清攝影
```

## 🔧 API 文檔

### 生成圖片

**POST** `/api/generate-image`

**請求體:**
```json
{
  "prompt": "圖片描述",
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
  "imageUrl": "生成的圖片 URL",
  "prompt": "原始提示詞",
  "size": "圖片尺寸",
  "timestamp": "生成時間"
}
```

### 健康檢查

**GET** `/health`

檢查 API 服務狀態。

## 🔒 安全特性

- **內容過濾**: 自動過濾不當內容描述
- **速率限制**: 每 IP 15 分鐘最多 10 次請求
- **輸入驗證**: 嚴格的輸入格式和長度檢查
- **CORS 保護**: 僅允許授權的前端域名
- **Helmet 安全**: HTTP 安全頭部保護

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
| `OPENAI_API_KEY` | OpenAI API 金鑰 | 無（必須設定） |
| `PORT` | 後端伺服器端口 | 3001 |
| `NODE_ENV` | 運行環境 | development |
| `FRONTEND_URL` | 前端 URL（CORS 用） | http://localhost:3000 |

## 🆘 常見問題

### Q: 如何取得 OpenAI API 金鑰？
A: 前往 [OpenAI Platform](https://platform.openai.com/) 註冊帳號並創建 API 金鑰。

### Q: 沒有 API 金鑰可以使用嗎？
A: 可以！應用會自動進入模擬模式，使用佔位圖片展示功能。

### Q: 為什麼生成圖片失敗？
A: 請檢查：
- API 金鑰是否正確設定
- 描述是否符合內容政策
- 網路連線是否正常
- 是否超過 API 使用限制

### Q: 如何修改圖片生成參數？
A: 在 `backend/services/imageService.js` 中修改 DALL-E 參數。

## 🤝 貢獻指南

1. Fork 本專案
2. 創建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 開啟 Pull Request

## 📄 授權條款

本專案採用 MIT 授權條款 - 詳見 [LICENSE](LICENSE) 檔案。

## 🙏 致謝

- [OpenAI](https://openai.com/) - 提供強大的 DALL-E 圖片生成 API
- [React](https://reactjs.org/) - 優秀的前端框架
- [Express.js](https://expressjs.com/) - 簡潔的後端框架

---

**🎉 開始創造您的 AI 藝術作品吧！**