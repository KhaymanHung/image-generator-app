const express = require('express');
const router = express.Router();
const imageService = require('../services/imageService');
const { validatePrompt } = require('../middleware/validation');

// 生成圖片端點
router.post('/generate-image', validatePrompt, async (req, res, next) => {
  try {
    const { prompt, size = '1024x1024', quality = 'standard' } = req.body;
    
    console.log(`🎨 收到圖片生成請求: "${prompt}"`);
    
    const result = await imageService.generateImage({
      prompt,
      size,
      quality
    });
    
    console.log(`✅ 圖片生成成功`);
    
    res.json({
      success: true,
      imageUrl: result.imageUrl,
      prompt: prompt,
      size: size,
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('❌ 圖片生成失敗:', error.message);
    next(error);
  }
});

// 取得支援的圖片尺寸
router.get('/supported-sizes', (req, res) => {
  res.json({
    sizes: [
      { value: '1024x1024', label: '正方形 (1024x1024)', recommended: true },
      { value: '1792x1024', label: '橫向 (1792x1024)' },
      { value: '1024x1792', label: '直向 (1024x1792)' }
    ],
    qualities: [
      { value: 'standard', label: '標準品質', recommended: true },
      { value: 'hd', label: '高清品質' }
    ]
  });
});

module.exports = router;