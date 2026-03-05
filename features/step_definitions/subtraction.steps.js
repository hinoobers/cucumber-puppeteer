const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');

When('Kasutaja sisestab kehtiva lahutamistehte', async function () {
  await this.page.locator('::-p-xpath(//button[text()="5"])').click();
  await this.page.locator('::-p-xpath(//button[text()="-"])').click();
  await this.page.locator('::-p-xpath(//button[text()="3"])').click();
});

Then('Kasutaja peaks nägema lahutamistehte vastust', async function () {
    const result = await this.page.$eval('.display', el => el.value);
    expect(result.trim()).to.equal('2');
});
