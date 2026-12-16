# BrowserStack App Automate onboarding

Two minimal, independent setups for running mobile app tests on real devices in BrowserStack App Automate. Each has the BrowserStack SDK integrated and one end-to-end test for the BStack Bank Android app (login → skip biometric → disable Biometric Login in Profile → $1 transfer → verify on Transactions).

| Setup | Stack | Run command | Guide |
| --- | --- | --- | --- |
| [`appium-pytest/`](appium-pytest/) | Appium + pytest + `browserstack-sdk` | `browserstack-sdk pytest -s tests/` | [README](appium-pytest/README.md) |
| [`wdio/`](wdio/) | WebdriverIO + `@wdio/browserstack-service` | `npm test` | [README](wdio/README.md) |

## Quick start

1. Get your username and access key from [BrowserStack Account settings](https://www.browserstack.com/accounts/profile/details).
2. Set them as environment variables (nothing secret is stored in this repo):

   | OS / shell | Command |
   | --- | --- |
   | macOS / Linux (bash, zsh) | `export BROWSERSTACK_USERNAME="<user>"` and `export BROWSERSTACK_ACCESS_KEY="<key>"` |
   | Windows PowerShell | `$env:BROWSERSTACK_USERNAME = "<user>"` and `$env:BROWSERSTACK_ACCESS_KEY = "<key>"` |
   | Windows cmd.exe | `set BROWSERSTACK_USERNAME=<user>` and `set BROWSERSTACK_ACCESS_KEY=<key>` |

3. Pick a setup and follow its README for the full macOS and Windows install steps.

## Using your own app

Download the sample app from the [v2.0.0 release](https://github.com/BrowserStackCE/AppAutomate-Onboarding/releases/download/v2.0.0/BStack-Bank-V2.0.0.apk), then replace the `/path/to/BStack-Bank.apk` placeholder with the APK's path on your machine in `appium-pytest/browserstack.yml` (`app`) or `wdio/wdio.conf.js` (`appium:app`). The BrowserStack SDK uploads the file on each run. To test your own app, point the same setting at its APK and update the locators in the test.
