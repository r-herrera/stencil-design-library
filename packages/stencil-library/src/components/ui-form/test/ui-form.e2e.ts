import { newE2EPage } from '@stencil/core/testing';

describe('ui-form', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<ui-form></ui-form>');

    const element = await page.find('ui-form');
    expect(element).toHaveClass('hydrated');
  });
});
