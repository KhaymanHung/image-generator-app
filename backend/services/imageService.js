const OpenAI = require('openai');

class ImageService {
  constructor() {
    if (!process.env.OPENAI_API_KEY) {
      console.warn('⚠️  OpenAI API Key 未設定，將使用模擬模式');
      this.openai = null;
      this.mockMode = true;
    } else {
      this.openai = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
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

      // 使用 OpenAI DALL-E 3 生成圖片
      const response = await this.openai.images.generate({
        model: 'dall-e-3',
        prompt: this.enhancePrompt(prompt),
        n: 1,
        size: size,
        quality: quality,
        response_format: 'url'
      });

      if (!response.data || response.data.length === 0) {
        throw new Error('OpenAI API 沒有返回圖片數據');
      }

      return {
        imageUrl: response.data[0].url,
        revisedPrompt: response.data[0].revised_prompt
      };

    } catch (error) {
      console.error('ImageService 錯誤:', error);
      
      // 如果是 OpenAI API 錯誤，提供更友善的錯誤訊息
      if (error.status === 400) {
        throw new Error('圖片描述不符合內容政策，請修改您的描述');
      } else if (error.status === 401) {
        throw new Error('OpenAI API 金鑰無效');
      } else if (error.status === 429) {
        throw new Error('API 請求次數已達上限，請稍後再試');
      } else if (error.status === 500) {
        throw new Error('OpenAI 服務暫時不可用，請稍後再試');
      }
      
      throw new Error(`圖片生成失敗: ${error.message}`);
    }
  }

  // 增強提示詞以獲得更好的結果
  enhancePrompt(prompt) {
    // 如果提示詞過短，添加一些通用的品質描述
    if (prompt.length < 20) {
      return `${prompt}, high quality, detailed, beautiful lighting, professional photography`;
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