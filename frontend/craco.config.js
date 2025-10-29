const path = require('path');

module.exports = {
  webpack: {
    configure: (webpackConfig, { env, paths }) => {
      // 修復 webpack-dev-server 5.x 兼容性問題
      if (env === 'development') {
        webpackConfig.devServer = {
          ...webpackConfig.devServer,
          allowedHosts: 'all',
          host: 'localhost',
          port: 3000,
          hot: true,
          liveReload: true,
          historyApiFallback: true,
          compress: true,
          client: {
            webSocketURL: 'auto://0.0.0.0:0/ws'
          }
        };
      }
      return webpackConfig;
    }
  },
  devServer: {
    allowedHosts: 'all',
    host: 'localhost',
    port: 3000
  }
};