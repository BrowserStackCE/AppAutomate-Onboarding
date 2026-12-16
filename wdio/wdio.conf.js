export const config = {
  user: process.env.BROWSERSTACK_USERNAME,
  key: process.env.BROWSERSTACK_ACCESS_KEY,
  hostname: 'hub.browserstack.com',
  specs: ['./test/specs/**/*.js'],
  maxInstances: 5,
  capabilities: [
    ['Samsung Galaxy S23', '13.0'],
    ['Samsung Galaxy S26', '16.0'],
    ['Google Pixel 11', '17.0'],
    ['Google Pixel 10', '16.0'],
    ['Samsung Galaxy S25', '17.0'],
  ].map(([deviceName, platformVersion]) => ({
    platformName: 'android',
    'appium:deviceName': deviceName,
    'appium:platformVersion': platformVersion,
    'appium:app': '/path/to/BStack-Bank.apk',
    'appium:autoGrantPermissions': true,
    'appium:allowInvisibleElements': true,
    'bstack:options': {
      projectName: 'AppAutomate Onboarding',
      buildName: 'Onboarding Build',
      appiumVersion: '2.19.0',
      appProfiling: true,
      selfHeal: true,
      networkLogs: true,
      interactiveDebugging: true
    },
  })),
  services: [
    [
      'browserstack',
      {
        browserstackLocal: true,
        testObservability: true,
        testObservabilityOptions: {
          projectName: 'AppAutomate Onboarding',
          buildName: 'Onboarding Build',
        },
      },
    ],
  ],
  framework: 'mocha',
  reporters: [],
  mochaOpts: { ui: 'bdd', timeout: 120000 },
  waitforTimeout: 30000,
};
