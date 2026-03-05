const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');

When('Kasutaja sisestab kehtiva korrutamistehte', async function () {
  await this.page.locator('::-p-xpath(//button[text()="5"])').click();
  await this.page.locator('::-p-xpath(//button[text()="x"])').click();
  await this.page.locator('::-p-xpath(//button[text()="3"])').click();
});

Then('Kasutaja peaks nägema korrutamistehte vastust', async function () {
    const result = await this.page.$eval('.display', el => el.value);
    expect(result.trim()).to.equal('15');
});
