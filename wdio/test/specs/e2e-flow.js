import { $, expect } from '@wdio/globals';

const uia = (s) => `android=new UiSelector().${s}`;
const scrollTo = (resourceId) =>
  $(
    'android=new UiScrollable(new UiSelector().scrollable(true).instance(0))' +
      `.scrollIntoView(new UiSelector().resourceId("${resourceId}"))`
  );

describe('BrowserStack Bank e2e flow', () => {
  it('e2e flow: login, disable biometric, send $1, verify in Transactions', async () => {
    // Login with the demo user
    await $(uia('resourceId("email-input")')).waitForDisplayed({ timeout: 30000 });
    await $('~Regular User').click();
    await $('~Sign in to your account').click();

    // Biometric screen can take ~1 minute: use the in-app "Skip this step"
    const skip = $('~Skip biometric verification');
    await skip.waitForDisplayed({ timeout: 90000 });
    await skip.click();

    const quickActions = $(uia('text("Quick Actions")'));
    await quickActions.waitForDisplayed({ timeout: 30000 });
    await expect(quickActions).toHaveText('Quick Actions');

    // Profile > disable biometric login
    await $(uia('descriptionContains("Profile")')).click();
    await scrollTo('biometric-toggle');
    const toggle = $(uia('resourceId("biometric-toggle")'));
    await toggle.waitForDisplayed({ timeout: 30000 });
    await expect(toggle).toHaveAttribute(
      'content-desc',
      'Biometric login is enabled, tap to disable'
    );
    await toggle.click();
    const disabled = $(uia('text("Disabled")'));
    await disabled.waitForDisplayed({ timeout: 30000 });
    await expect(disabled).toHaveText('Disabled');

    // Send a $1 transfer (no biometric prompt now)
    await $(uia('descriptionContains("Transfer")')).click();
    const recipient = $('~JC, James Carter, ****8731');
    await recipient.waitForDisplayed({ timeout: 30000 });
    await recipient.click();
    await scrollTo('amount-input');
    const amount = $(uia('resourceId("amount-input")'));
    await amount.waitForDisplayed({ timeout: 30000 });
    await amount.setValue('1');
    await scrollTo('send-btn');
    await $('~Send money').click();
    const authenticate = $(uia('descriptionContains("Authenticate")'));
    await authenticate.waitForDisplayed({ timeout: 30000 });
    await authenticate.click();

    const confirmation = $(uia('text("$1.00 sent to James Carter")'));
    await confirmation.waitForDisplayed({ timeout: 30000 });
    await expect(confirmation).toHaveText('$1.00 sent to James Carter');
    await $('~Done, close transfer confirmation').click();

    // Verify the new entry on the Transactions screen
    await $(uia('descriptionContains("Transactions")')).click();
    const totalIn = $(uia('text("Total In")'));
    await totalIn.waitForDisplayed({ timeout: 30000 });
    await expect(totalIn).toHaveText('Total In');
    const newest = $(uia('text("$1.00")'));
    await newest.waitForDisplayed({ timeout: 30000 });
    await expect(newest).toHaveText('$1.00');
  });
});
