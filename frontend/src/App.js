import React, { useState } from 'react';
import ImageGenerator from './components/ImageGenerator';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>🎨 AI圖片生成器</h1>
        <p>輸入描述，讓 AI 為您創造獨特的圖片</p>
      </header>
      <main>
        <ImageGenerator />
      </main>
    </div>
  );
}

export default App;