// 錯誤處理中間件
const errorHandler = (err, req, res, next) => {
  console.error('❌ 錯誤詳情:', {
    message: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
    timestamp: new Date().toISOString()
  });

  // 默認錯誤狀態碼
  let statusCode = err.statusCode || 500;
  let message = err.message || '伺服器內部錯誤';

  // OpenAI API 特定錯誤處理
  if (err.status) {
    statusCode = err.status;
    switch (err.status) {
      case 400:
        message = '請求無效，請檢查您的輸入';
        break;
      case 401:
        message = 'API 金鑰無效或已過期';
        break;
      case 429:
        message = '請求過於頻繁，請稍後再試';
        break;
      case 500:
        message = '外部服務暫時不可用';
        break;
    }
  }

  // 驗證錯誤
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = '輸入驗證失敗: ' + err.message;
  }

  // 超時錯誤
  if (err.code === 'ECONNABORTED' || err.code === 'ETIMEDOUT') {
    statusCode = 408;
    message = '請求超時，請重試';
  }

  res.status(statusCode).json({
    success: false,
    error: message,
    ...(process.env.NODE_ENV === 'development' && {
      stack: err.stack,
      details: err
    })
  });
};

module.exports = errorHandler;