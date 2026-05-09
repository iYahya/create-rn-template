describe('Login Flow', () => {
  beforeAll(async () => {
    await device.launchApp({ newInstance: true });
  });

  it('logs in and sees home screen', async () => {
    await element(by.id('login-email')).tap();
    await element(by.id('login-email')).typeText('test@rntemplate.dev');
    await element(by.id('login-password')).tap();
    await element(by.id('login-password')).typeText('password123');
    await element(by.id('login-button')).tap();

    await expect(element(by.text('Home'))).toBeVisible();
  });
});
