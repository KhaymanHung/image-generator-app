const axios = require('axios');

class ImageService {
  constructor() {
    if (!process.env.PIXAI_API_KEY) {
      console.warn('⚠️  PixAI API Key 未設定，將使用模擬模式');
      this.pixaiApi = null;
      this.mockMode = true;
    } else {
      this.pixaiApi = axios.create({
        baseURL: 'https://api.pixai.art',
        headers: {
          'Authorization': `Bearer ${process.env.PIXAI_API_KEY}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      });
      this.mockMode = false;
    }
  }

  async generateImage({ prompt, size = '1024x1024', quality = 'standard' }) {
    try {
      // 如果是模擬模式，返回佔位圖片
      if (this.mockMode) {
        return await this.generateMockImage({ prompt, size });
      }

      // 使用 PixAI 生成圖片
      // 注意：PixAI 主要支援動漫風格，我們會自動增強提示詞
      const response = await this.pixaiApi.post('/v1/generate', {
        prompt: this.enhancePrompt(prompt),
        model: 'pixai-xl', // PixAI 的默認模型
        width: parseInt(size.split('x')[0]),
        height: parseInt(size.split('x')[1]),
        samples: 1,
        steps: 20,
        cfg_scale: 7,
        style: 'anime', // PixAI 特有的動漫風格
        quality: quality === 'hd' ? 'high' : 'standard'
      });

      if (!response.data || !response.data.images || response.data.images.length === 0) {
        throw new Error('PixAI API 沒有返回圖片數據');
      }

      // PixAI 可能返回 URL 或 base64，我們需要處理兩種情況
      const imageData = response.data.images[0];
      let imageUrl;
      
      if (imageData.url) {
        imageUrl = imageData.url;
      } else if (imageData.base64) {
        imageUrl = `data:image/png;base64,${imageData.base64}`;
      } else {
        throw new Error('PixAI API 返回的圖片格式不正確');
      }

      return {
        imageUrl: imageUrl,
        revisedPrompt: imageData.revised_prompt || prompt,
        style: 'anime' // PixAI 特色：動漫風格
      };

    } catch (error) {
      console.error('ImageService 錯誤:', error);
      
      // 如果是 PixAI API 錯誤，提供更友善的錯誤訊息
      if (error.response?.status === 400) {
        throw new Error('圖片描述不符合內容政策或格式錯誤，請修改您的描述');
      } else if (error.response?.status === 401) {
        throw new Error('PixAI API 金鑰無效');
      } else if (error.response?.status === 402) {
        throw new Error('API 額度不足，請檢查您的 PixAI 帳戶餘額');
      } else if (error.response?.status === 429) {
        throw new Error('API 請求次數已達上限，請稍後再試');
      } else if (error.response?.status === 500) {
        throw new Error('PixAI 服務暫時不可用，請稍後再試');
      }
      
      throw new Error(`圖片生成失敗: ${error.message}`);
    }
  }

  // 增強提示詞以獲得更好的動漫風格結果
  enhancePrompt(prompt) {
    // PixAI 專門用於動漫風格，我們自動添加相關關鍵詞
    const animeKeywords = ['anime style', 'digital art', 'high quality', 'detailed'];
    
    // 檢查是否已經包含動漫相關關鍵詞
    const hasAnimeTerms = /anime|manga|chibi|kawaii|otaku|waifu|illustration/i.test(prompt);
    
    if (prompt.length < 20 || !hasAnimeTerms) {
      return `${prompt}, anime style, digital art, high quality, detailed, beautiful illustration`;
    }
    
    return prompt;
  }

  // 模擬模式：生成佔位圖片
  async generateMockImage({ prompt, size }) {
    console.log(`🧪 模擬模式: 為 "${prompt}" 生成 ${size} 圖片`);
    
    const [width, height] = size.split('x');
    const encodedPrompt = encodeURIComponent(prompt.substring(0, 50));
    
    // 使用 Picsum 作為佔位圖片服務
    const mockImageUrl = `https://picsum.photos/${width}/${height}?random=${Date.now()}`;
    
    // 模擬 API 延遲
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    return {
      imageUrl: mockImageUrl,
      revisedPrompt: `模擬生成: ${prompt}`
    };
  }

  // 驗證圖片 URL 是否有效
  async validateImageUrl(url) {
    try {
      const response = await fetch(url, { method: 'HEAD' });
      return response.ok;
    } catch (error) {
      return false;
    }
  }
}

module.exports = new ImageService();