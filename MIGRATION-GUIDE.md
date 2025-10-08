# 從 Stability AI 遷移到 PixAI 的設定指南

## 🎯 遷移完成！

您的圖像生成應用程式已經成功從 **Stability AI** 遷移到 **PixAI**，現在專門生成動漫風格圖像！

## 📋 變更摘要

### 1. **API 提供商**
- ❌ 原本：Stability AI Stable Diffusion
- ✅ 現在：PixAI（專門動漫風格）

### 2. **環境變數**
- ❌ 原本：`STABILITY_API_KEY`
- ✅ 現在：`PIXAI_API_KEY`

### 3. **圖像風格**
- ❌ 原本：通用風格
- ✅ 現在：專門動漫/插畫風格

## 🚀 設定步驟

### 1. 取得 PixAI API 金鑰
1. 前往 https://pixai.art/
2. 註冊帳戶
3. 前往設定頁面找到 API 設定
4. 創建新的 API 金鑰

### 2. 設定環境變數
1. 複製 `.env.example` 為 `.env`：
```bash
copy .env.example .env
```

2. 編輯 `.env` 檔案，填入您的 API 金鑰：
```env
PIXAI_API_KEY=your-pixai-api-key-here
```

### 3. 安裝依賴項目
```bash
cd backend
npm install
```

### 4. 啟動應用程式
```bash
npm run dev
```

## 🆚 API 比較

| 特性 | Stability AI | PixAI |
|------|--------------|-------|
| 圖片風格 | 通用風格 | 專門動漫/插畫 |
| 圖片品質 | 很高 | 動漫風格極高 |
| 生成速度 | 中等 | 快 |
| 價格 | 中等 | 較低 |
| 適用場景 | 通用 | 動漫、遊戲、插畫 |

## 🎨 PixAI 特色

### 動漫風格專精
- 🌸 **二次元專門**: 專為動漫、漫畫風格優化
- 🎭 **角色生成**: 擅長生成動漫角色
- 🎨 **插畫品質**: 高品質插畫風格輸出
- 💫 **風格一致**: 動漫風格保持度高

### 自動風格優化
系統會自動為您的提示詞添加動漫相關關鍵詞：
- `anime style`
- `digital art`
- `high quality`
- `detailed`
- `beautiful illustration`

## 🔧 技術細節

### 新的 API 參數
```javascript
{
  prompt: "enhanced_prompt",
  model: "pixai-xl",
  width: 1024,
  height: 1024,
  samples: 1,
  steps: 20,
  cfg_scale: 7,
  style: "anime",
  quality: "standard"
}
```

### 回傳格式
```javascript
{
  imageUrl: "data:image/png;base64,..." 或 "https://...",
  revisedPrompt: "原始或修訂後的提示詞",
  style: "anime"
}
```

## 💡 使用建議

### 最佳提示詞示例
```
# 角色生成
一個可愛的動漫女孩，粉色頭髮，大眼睛，校服，櫻花背景

# 場景生成
動漫風格的日式庭院，櫻花飄落，夕陽西下，溫馨的氛圍

# 幻想場景
魔法少女在月光下飛行，星空背景，魔法光效，夢幻風格
```

### 關鍵詞技巧
- ✅ **使用**: `可愛`、`美麗`、`夢幻`、`溫馨`
- ✅ **動漫術語**: `chibi`、`kawaii`、`bishoujo`
- ✅ **風格詞**: `插畫風格`、`動漫風格`、`二次元`
- ❌ **避免**: 過於寫實的描述

## 🚨 注意事項

1. **風格限制**: PixAI 主要生成動漫風格，不適合寫實照片
2. **內容政策**: 遵守動漫內容創作規範
3. **API 額度**: 注意使用量和計費方式
4. **圖片版權**: 生成的圖片遵循 PixAI 的使用條款

## 🔮 未來擴展

### 多風格支援架構
```javascript
class ImageService {
  constructor() {
    this.provider = process.env.AI_PROVIDER || 'pixai';
    // 支援: 'pixai', 'stability', 'openai', 'grok'
    this.initializeProvider();
  }
  
  async generateImage(options) {
    switch(this.provider) {
      case 'pixai':
        return this.generateWithPixAI(options);
      case 'stability':
        return this.generateWithStability(options);
      // ... 其他提供商
    }
  }
}
```

## 🆘 疑難排解

### 常見錯誤
1. **401 Unauthorized**: 檢查 PixAI API 金鑰是否正確
2. **402 Payment Required**: 檢查 PixAI 帳戶餘額
3. **400 Bad Request**: 檢查提示詞是否符合內容政策

### 風格調整
如果生成的圖片風格不符預期：
- 添加更具體的動漫風格描述
- 使用日文動漫術語
- 參考知名動漫作品風格

### 聯絡支援
- PixAI 官網：https://pixai.art/
- PixAI 文檔：查看官方 API 文檔
- GitHub Issues: 在此專案中創建 issue

## 🎌 專門術語參考

### 動漫風格詞彙
- **Kawaii** (かわいい): 可愛
- **Bishoujo** (美少女): 美少女
- **Chibi** (ちび): Q版、迷你風格
- **Moe** (萌): 萌系風格
- **Shoujo** (少女): 少女漫畫風格
- **Shounen** (少年): 少年漫畫風格

---

✅ **遷移完成！** 您的應用程式現在使用 PixAI 專門生成動漫風格圖像！🎨