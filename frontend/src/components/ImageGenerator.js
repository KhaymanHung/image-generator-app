import React, { useState } from 'react';
import axios from 'axios';
import './ImageGenerator.css';

const ImageGenerator = () => {
  const [prompt, setPrompt] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const generateImage = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) {
      setError('請輸入圖片描述');
      return;
    }

    setLoading(true);
    setError('');
    setImageUrl('');

    try {
      const response = await axios.post('/api/generate-image', {
        prompt: prompt.trim()
      });

      setImageUrl(response.data.imageUrl);
    } catch (err) {
      console.error('生成圖片錯誤:', err);
      setError(
        err.response?.data?.error || 
        '生成圖片時發生錯誤，請稍後再試'
      );
    } finally {
      setLoading(false);
    }
  };

  const downloadImage = () => {
    if (imageUrl) {
      const link = document.createElement('a');
      link.href = imageUrl;
      link.download = `ai-generated-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="image-generator">
      <div className="generator-container">
        <form onSubmit={generateImage} className="input-form">
          <div className="input-group">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="描述您想要的圖片...例如：一隻可愛的小貓在彩虹橋上玩耍"
              className="prompt-input"
              rows="3"
              maxLength="1000"
              disabled={loading}
            />
            <button 
              type="submit" 
              className={`generate-btn ${loading ? 'loading' : ''}`}
              disabled={loading}
            >
              {loading ? (
                <>
                  <div className="spinner"></div>
                  生成中...
                </>
              ) : (
                '🎨 生成圖片'
              )}
            </button>
          </div>
        </form>

        {error && (
          <div className="error-message">
            ⚠️ {error}
          </div>
        )}

        {imageUrl && (
          <div className="image-result">
            <div className="image-container">
              <img 
                src={imageUrl} 
                alt="AI生成的圖片" 
                className="generated-image"
                onError={() => setError('圖片載入失敗')}
              />
              <div className="image-actions">
                <button 
                  onClick={downloadImage}
                  className="download-btn"
                >
                  📥 下載圖片
                </button>
                <button 
                  onClick={() => {
                    setImageUrl('');
                    setPrompt('');
                  }}
                  className="clear-btn"
                >
                  🗑️ 清除
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="tips">
          <h3>💡 使用技巧：</h3>
          <ul>
            <li>詳細描述您想要的場景、風格和情感</li>
            <li>可以指定藝術風格，如「油畫風格」、「動漫風格」</li>
            <li>加入光線描述，如「夕陽西下」、「柔和燈光」</li>
            <li>描述越具體，生成的圖片越符合預期</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ImageGenerator;