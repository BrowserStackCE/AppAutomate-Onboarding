import pytest
from appium import webdriver
from appium.options.android import UiAutomator2Options
from appium.webdriver.common.appiumby import AppiumBy
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import WebDriverWait

RECIPIENT = "JC, James Carter, ****8731"
AMOUNT = "1"


@pytest.fixture
def driver():
    # The BrowserStack SDK injects the hub URL, credentials, app and device
    # from browserstack.yml at runtime.
    options = UiAutomator2Options()
    options.set_capability("autoGrantPermissions", True)
    options.set_capability("appium:allowInvisibleElements", True)
    drv = webdriver.Remote("http://hub.browserstack.com/wd/hub", options=options)
    yield drv
    drv.quit()


def uia(selector):
    return (AppiumBy.ANDROID_UIAUTOMATOR, f"new UiSelector().{selector}")


def acc(value):
    return (AppiumBy.ACCESSIBILITY_ID, value)


def tab(name):
    # Bottom-nav tabs have content-desc ", <name>"; match on the stable name
    return uia(f'descriptionContains("{name}")')


def test_e2e_flow(driver):
    wait = WebDriverWait(driver, 30)
    long_wait = WebDriverWait(driver, 90)

    # Login with the demo user
    wait.until(EC.visibility_of_element_located(uia('resourceId("email-input")')))
    driver.find_element(*acc("Regular User")).click()
    driver.find_element(*acc("Sign in to your account")).click()

    # Biometric screen (can take ~1 minute): use the in-app "Skip this step"
    long_wait.until(EC.element_to_be_clickable(acc("Skip biometric verification"))).click()

    home = wait.until(EC.visibility_of_element_located(uia('text("Quick Actions")')))
    assert home.text == "Quick Actions"

    # Profile > disable biometric login
    wait.until(EC.element_to_be_clickable(tab("Profile"))).click()
    driver.find_element(
        AppiumBy.ANDROID_UIAUTOMATOR,
        'new UiScrollable(new UiSelector().scrollable(true).instance(0))'
        '.scrollIntoView(new UiSelector().resourceId("biometric-toggle"))',
    )
    toggle = wait.until(
        EC.element_to_be_clickable(uia('resourceId("biometric-toggle")'))
    )
    assert toggle.get_attribute("content-desc") == "Biometric login is enabled, tap to disable"
    toggle.click()
    disabled = wait.until(
        EC.visibility_of_element_located(uia('text("Disabled")'))
    )
    assert disabled.text == "Disabled"

    # Send a $1 transfer (no biometric prompt now)
    wait.until(EC.element_to_be_clickable(tab("Transfer"))).click()
    wait.until(EC.element_to_be_clickable(acc(RECIPIENT))).click()
    driver.find_element(
        AppiumBy.ANDROID_UIAUTOMATOR,
        'new UiScrollable(new UiSelector().scrollable(true).instance(0))'
        '.scrollIntoView(new UiSelector().resourceId("amount-input"))',
    )
    wait.until(
        EC.visibility_of_element_located(uia('resourceId("amount-input")'))
    ).send_keys(AMOUNT)
    driver.find_element(
        AppiumBy.ANDROID_UIAUTOMATOR,
        'new UiScrollable(new UiSelector().scrollable(true).instance(0))'
        '.scrollIntoView(new UiSelector().resourceId("send-btn"))',
    )
    wait.until(EC.element_to_be_clickable(acc("Send money"))).click()
    wait.until(EC.element_to_be_clickable(uia('descriptionContains("Authenticate")'))).click()

    confirmation = wait.until(
        EC.visibility_of_element_located(uia('text("$1.00 sent to James Carter")'))
    )
    assert confirmation.text == "$1.00 sent to James Carter"
    driver.find_element(*acc("Done, close transfer confirmation")).click()

    # Verify the transfer on the Transactions screen
    wait.until(EC.element_to_be_clickable(tab("Transactions"))).click()
    total_in = wait.until(EC.visibility_of_element_located(uia('text("Total In")')))
    assert total_in.text == "Total In"
    newest = wait.until(EC.visibility_of_element_located(uia('text("$1.00")')))
    assert newest.text == "$1.00"
