module.exports = {
    apps: [
      {
        name: 'trade-engine',
        script: './tradeEngine.js',
        cwd: __dirname,
        watch: false,
        env: {
          NODE_ENV: 'production'
        }
      }
    ]
  };
  