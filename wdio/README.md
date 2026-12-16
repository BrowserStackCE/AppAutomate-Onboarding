# App Automate onboarding: WebdriverIO

Runs one end-to-end test of the BStack Bank Android app on a real device in BrowserStack App Automate, using WebdriverIO and the `@wdio/browserstack-service`.

**What the test does:** login (demo user) → skip biometric → Profile > turn off Biometric Login → send a $1 transfer → check the new entry on the Transactions screen.

```
wdio/
├── package.json         # wdio dev dependencies and the `npm test` script
├── wdio.conf.js         # credentials (from env), app, device, BrowserStack service
└── test/specs/e2e-flow.js  # the e2e flow test
```

## Prerequisites

- Node.js 18 or newer (20 tested) and npm
- A BrowserStack account: username and access key from [Account settings](https://www.browserstack.com/accounts/profile/details)
- The app: download [BStack-Bank.apk](https://github.com/BrowserStackCE/AppAutomate-Onboarding/releases/download/v2.0.0/BStack-Bank-V2.0.0.apk), then set `appium:app` in `wdio.conf.js` to its path on your machine (replace the `/path/to/BStack-Bank.apk` placeholder)

## Setup on macOS / Linux

```bash
cd wdio
npm install

export BROWSERSTACK_USERNAME="<your-username>"
export BROWSERSTACK_ACCESS_KEY="<your-access-key>"
```

## Setup on Windows

PowerShell:

```powershell
cd wdio
npm install

$env:BROWSERSTACK_USERNAME = "<your-username>"
$env:BROWSERSTACK_ACCESS_KEY = "<your-access-key>"
```

Command Prompt (cmd.exe):

```bat
cd wdio
npm install

set BROWSERSTACK_USERNAME=<your-username>
set BROWSERSTACK_ACCESS_KEY=<your-access-key>
```

## Run the test

Same command on every OS:

```bash
npm test
```

The run prints a link to the build on the BrowserStack dashboard (video, device logs, network logs).

## Configuration

Edit `wdio.conf.js`:

| Key | Purpose |
| --- | --- |
| `appium:app` | Path to the downloaded APK. Replace the `/path/to/BStack-Bank.apk` placeholder with your local path; the BrowserStack service uploads the file for you |
| `capabilities` | Devices and OS versions. Runs on 5: Samsung Galaxy S23 (13.0), Samsung Galaxy S26 (16.0), Google Pixel 11 (17.0), Google Pixel 10 (16.0), Samsung Galaxy S25 (17.0) |
| `maxInstances` | Parallel sessions (5 so all devices run together) |
| `bstack:options.appiumVersion` | Pins Appium 2.19.0, which becomes BrowserStack's default on December 22, 2026 (the default is 1.x until then), so tests behave the same before and after |
| `services[browserstack].browserstackLocal` | Starts BrowserStack Local so sessions can reach resources on your machine or network; set to `false` if you don't need it |
| `bstack:options.appProfiling` | Collects CPU, memory and battery data for each session |
| `bstack:options.networkLogs` | Captures the app's network traffic for each session |
| `bstack:options.selfHeal` | Lets BrowserStack recover a test when a locator no longer matches |
| `bstack:options.projectName` / `buildName` | How the build is named on the dashboard |

Credentials are read from `BROWSERSTACK_USERNAME` and `BROWSERSTACK_ACCESS_KEY`; never commit them.

## Notes

- The test runs once per device (5 sessions), so all 5 devices must be available on your plan; lower the `capabilities` list if not.
- The biometric screen can take up to a minute to appear after sign-in, so the test waits up to 90 seconds for it.
- In native app tests use `waitForDisplayed` / `waitForExist`; `waitForClickable` is not supported for native apps.
- The test changes app data (a $1 transfer is sent each run and Biometric Login is turned off for the demo user).
