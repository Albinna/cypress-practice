const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,

  e2e: {
    baseUrl: 'https://qauto.forstudy.space',
    defaultCommandTimeout: 10000,
    screenshotOnRunFailure: true,
    // video: true
    // retries:{ 
    //   runMode: 2, 
    //   openMode: 2
    // }
  },
});
