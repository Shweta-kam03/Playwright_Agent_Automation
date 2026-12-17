import { type Locator, type Page } from '@playwright/test';

export class CheckoutOverviewPage {
  readonly itemNames: Locator;
  readonly itemPrices: Locator;
  readonly itemTotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly paymentInformation: Locator;
  readonly shippingInformation: Locator;
  readonly cancelButton: Locator;
  readonly finishButton: Locator;

  constructor(readonly page: Page) {
    this.itemNames = page.locator('.cart_item .inventory_item_name');
    this.itemPrices = page.locator('.cart_item .inventory_item_price');
    this.itemTotal = page.locator('.summary_subtotal_label');
    this.tax = page.locator('.summary_tax_label');
    this.total = page.locator('.summary_total_label');
    this.paymentInformation = page.getByText('Payment Information:', { exact: true });
    this.shippingInformation = page.getByText('Shipping Information:', { exact: true });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
    this.finishButton = page.getByRole('button', { name: 'Finish' });
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }
}