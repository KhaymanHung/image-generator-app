// 輸入驗證中間件
const validatePrompt = (req, res, next) => {
  const { prompt } = req.body;

  // 檢查 prompt 是否存在
  if (!prompt) {
    return res.status(400).json({
      success: false,
      error: '請提供圖片描述'
    });
  }

  // 檢查 prompt 是否為字串
  if (typeof prompt !== 'string') {
    return res.status(400).json({
      success: false,
      error: '圖片描述必須是文字'
    });
  }

  // 去除前後空白並檢查長度
  const trimmedPrompt = prompt.trim();
  
  if (trimmedPrompt.length === 0) {
    return res.status(400).json({
      success: false,
      error: '圖片描述不能為空'
    });
  }

  if (trimmedPrompt.length < 3) {
    return res.status(400).json({
      success: false,
      error: '圖片描述至少需要 3 個字符'
    });
  }

  if (trimmedPrompt.length > 1000) {
    return res.status(400).json({
      success: false,
      error: '圖片描述不能超過 1000 個字符'
    });
  }

  // 簡單的內容過濾
  const prohibitedWords = [
    'violence', 'violent', 'blood', 'gore', 'nsfw', 'nude', 'naked',
    '暴力', '血腥', '裸體', '色情'
  ];

  const lowerPrompt = trimmedPrompt.toLowerCase();
  const hasProhibitedContent = prohibitedWords.some(word => 
    lowerPrompt.includes(word.toLowerCase())
  );

  if (hasProhibitedContent) {
    return res.status(400).json({
      success: false,
      error: '圖片描述包含不當內容，請修改您的描述'
    });
  }

  // 將清理後的 prompt 放回 req.body
  req.body.prompt = trimmedPrompt;
  next();
};

// 驗證圖片尺寸
const validateImageSize = (req, res, next) => {
  const { size } = req.body;
  
  if (size) {
    const validSizes = ['1024x1024', '1792x1024', '1024x1792'];
    if (!validSizes.includes(size)) {
      return res.status(400).json({
        success: false,
        error: '不支援的圖片尺寸',
        validSizes
      });
    }
  }
  
  next();
};

// 驗證圖片品質
const validateImageQuality = (req, res, next) => {
  const { quality } = req.body;
  
  if (quality) {
    const validQualities = ['standard', 'hd'];
    if (!validQualities.includes(quality)) {
      return res.status(400).json({
        success: false,
        error: '不支援的圖片品質',
        validQualities
      });
    }
  }
  
  next();
};

module.exports = {
  validatePrompt,
  validateImageSize,
  validateImageQuality
};