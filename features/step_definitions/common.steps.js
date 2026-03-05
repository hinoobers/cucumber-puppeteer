const { Given, When } = require('@cucumber/cucumber');

Given('Kasutaja avab kalkulaatorilehe', async function () {
  await this.page.goto('https://rakenduse-loomine.vercel.app/');
});

When('Vajutab = Nuppu', async function () {
  await this.page.locator('::-p-xpath(//button[text()="="])').click();
});
