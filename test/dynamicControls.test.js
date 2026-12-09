const { Builder, By, until } = require('selenium-webdriver');
const assert = require('node:assert/strict');

const URL = 'https://the-internet.herokuapp.com/dynamic_controls';
const WAIT_TIMEOUT = 10000;

describe('The Internet - Dynamic Controls Automation', function () {
  this.timeout(30000);
  let driver;

  // Rule: Each test must run on a freshly opened page
  beforeEach(async function () {
    driver = await new Builder().forBrowser('chrome').build();
    await driver.manage().window().maximize();
    await driver.get(URL);
  });

  afterEach(async function () {
    if (driver) {
      await driver.quit();
    }
  });

  it('Test 1: Remove the checkbox and verify confirmation message', async function () {
    const checkbox = await driver.findElement(By.id('checkbox'));
    const removeButton = await driver.findElement(By.css('#checkbox-example button'));

    await removeButton.click();

    // Explicit waits (no driver.sleep)
    await driver.wait(until.stalenessOf(checkbox), WAIT_TIMEOUT);
    const messageEl = await driver.wait(until.elementLocated(By.id('message')), WAIT_TIMEOUT);
    await driver.wait(until.elementIsVisible(messageEl), WAIT_TIMEOUT);

    const messageText = await messageEl.getText();
    assert.strictEqual(messageText, "It's gone!");

    const remainingCheckboxes = await driver.findElements(By.id('checkbox'));
    assert.strictEqual(remainingCheckboxes.length, 0, 'Checkbox should no longer be on the page');
  });

  it('Test 2: Enable the text field, type name, and verify enabled state', async function () {
    const inputField = await driver.findElement(By.css('#input-example input'));
    const enableButton = await driver.findElement(By.css('#input-example button'));

    // Check that the text field is disabled initially
    const isInitiallyEnabled = await inputField.isEnabled();
    assert.strictEqual(isInitiallyEnabled, false, 'Text field should be disabled initially');

    await enableButton.click();

    // Explicit wait until text field is enabled and ready for typing
    await driver.wait(until.elementIsEnabled(inputField), WAIT_TIMEOUT);

    const myName = 'Shariar Ahamed Ripon';
    await inputField.sendKeys(myName);

    const enteredValue = await inputField.getAttribute('value');
    assert.strictEqual(enteredValue, myName, 'Field should contain the typed name');

    const messageEl = await driver.wait(until.elementLocated(By.id('message')), WAIT_TIMEOUT);
    const messageText = await messageEl.getText();
    assert.strictEqual(messageText, "It's enabled!");
  });
});