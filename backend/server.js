const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const imageRoutes = require('./routes/imageRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3001;

// 安全中間件
app.use(helmet());

// 設定 trust proxy 以解決 rate limit 警告
app.set('trust proxy', 1);

// CORS 設定
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));

// 速率限制
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 分鐘
  max: 10, // 限制每個 IP 15分鐘內最多 10 次請求
  message: {
    error: '請求過於頻繁，請稍後再試'
  },
  standardHeaders: true,
  legacyHeaders: false,
  // 修復 X-Forwarded-For 警告
  trustProxy: true,
});

app.use('/api/', limiter);

// 解析 JSON
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// 健康檢查端點
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'AI動漫圖片生成器API正常運行',
    timestamp: new Date().toISOString()
  });
});

// API 路由
app.use('/api', imageRoutes);

// 404 處理
app.use('*', (req, res) => {
  res.status(404).json({
    error: '找不到請求的資源'
  });
});

// 錯誤處理中間件
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🚀 AI動漫圖片生成器服務運行在 http://localhost:${PORT}`);
  console.log(`📝 API文檔: http://localhost:${PORT}/health`);
  
  // 檢查必要的環境變數
  if (!process.env.PIXAI_API_KEY) {
    console.warn('⚠️  警告: 未設定 PIXAI_API_KEY 環境變數');
    console.warn('   請在 .env 檔案中設定您的 PixAI API 金鑰');
    console.warn('   或者系統將使用模擬模式運行');
  }
});