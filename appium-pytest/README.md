# App Automate onboarding: Appium + pytest

Runs one end-to-end test of the BStack Bank Android app on a real device in BrowserStack App Automate, using the BrowserStack SDK (`browserstack-sdk pytest`).

**What the test does:** login (demo user) → skip biometric → Profile > turn off Biometric Login → send a $1 transfer → check the new entry on the Transactions screen.

```
appium-pytest/
├── browserstack.yml     # credentials (from env), app, device, build/project names
├── requirements.txt     # browserstack-sdk, pytest, Appium-Python-Client
└── tests/test_e2e_flow.py  # the e2e flow test
```

## Prerequisites

- Python 3.9+ (3.12 tested)
- A BrowserStack account: username and access key from [Account settings](https://www.browserstack.com/accounts/profile/details)
- The app: download [BStack-Bank.apk](https://github.com/BrowserStackCE/AppAutomate-Onboarding/releases/download/v2.0.0/BStack-Bank-V2.0.0.apk), then set `app` in `browserstack.yml` to its path on your machine (replace the `/path/to/BStack-Bank.apk` placeholder)

## Setup on macOS / Linux

```bash
cd appium-pytest
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

export BROWSERSTACK_USERNAME="<your-username>"
export BROWSERSTACK_ACCESS_KEY="<your-access-key>"
```

## Setup on Windows

PowerShell:

```powershell
cd appium-pytest
py -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt

$env:BROWSERSTACK_USERNAME = "<your-username>"
$env:BROWSERSTACK_ACCESS_KEY = "<your-access-key>"
```

Command Prompt (cmd.exe):

```bat
cd appium-pytest
py -m venv .venv
.venv\Scripts\activate.bat
pip install -r requirements.txt

set BROWSERSTACK_USERNAME=<your-username>
set BROWSERSTACK_ACCESS_KEY=<your-access-key>
```

If PowerShell blocks the activate script, run once: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.

## Run the test

Same command on every OS (with the virtual environment active):

```bash
browserstack-sdk pytest -s tests/
```

Run a single test:

```bash
browserstack-sdk pytest -s tests/test_e2e_flow.py::test_e2e_flow
```

The run prints a link to the build on the BrowserStack dashboard (video, device logs, network logs).

## Configuration

Edit `browserstack.yml`:

| Key | Purpose |
| --- | --- |
| `app` | Path to the downloaded APK. Replace the `/path/to/BStack-Bank-V2.0.0.apk` placeholder with your local path; the SDK uploads the file for you |
| `platforms` | Devices and OS versions. Runs on 5: Samsung Galaxy S23 (13.0), Samsung Galaxy S26 (16.0), Google Pixel 11 (17.0), Google Pixel 10 (16.0), Samsung Galaxy S25 (17.0) |
| `parallelsPerPlatform` | Parallel sessions per device |
| `appiumVersion` | Pins Appium 2.19.0, which becomes BrowserStack's default on December 22, 2026 (the default is 1.x until then), so tests behave the same before and after |
| `browserstackLocal` | Starts BrowserStack Local so sessions can reach resources on your machine or network; set to `false` if you don't need it |
| `appProfiling` | Collects CPU, memory and battery data for each session |
| `networkLogs` | Captures the app's network traffic for each session |
| `selfHeal` | Lets BrowserStack recover a test when a locator no longer matches |
| `projectName` / `buildName` | How the build is named on the dashboard |

Credentials are read from `BROWSERSTACK_USERNAME` and `BROWSERSTACK_ACCESS_KEY`; never commit them.

## Notes

- The test runs once per device (5 sessions), so all 5 devices must be available on your plan; lower the `platforms` list if not.
- The biometric screen can take up to a minute to appear after sign-in, so the test waits up to 90 seconds for it.
- The test changes app data (a $1 transfer is sent each run and Biometric Login is turned off for the demo user).
