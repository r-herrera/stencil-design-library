import { newSpecPage } from '@stencil/core/testing';
import { UiForm } from '../ui-form';

describe('ui-form', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [UiForm],
      html: `<ui-form></ui-form>`,
    });
    expect(page.root).toEqualHtml(`
      <ui-form>
        <mock:shadow-root>
          <slot></slot>
        </mock:shadow-root>
      </ui-form>
    `);
  });
});
