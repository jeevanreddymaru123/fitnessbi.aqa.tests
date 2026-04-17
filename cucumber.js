// cucumber.js
const base = {
  parallel: 1,
  require: [
    'steps/**/*.ts',
    'support/**/*.ts'
  ],
  requireModule: ['ts-node/register'],
  format: [
    'html:reports/cucumber-report.html',
    'json:reports/cucumber-report.json', // Changed path to reports folder
    'progress'
  ],
  worldParameters: {
    screenshotsDir: 'screenshots/'
  }
};

module.exports = {
  default: {
    ...base,
    paths: [
      'features/**/Login.feature'
    ]
  },
 
};
