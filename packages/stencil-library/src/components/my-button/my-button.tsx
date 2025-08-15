import { Component, Host, h, Prop } from '@stencil/core';

@Component({
  tag: 'my-button',
  styleUrl: 'my-button.css',
  shadow: true,
})
export class MyButton {
  /**
   * The button text
   */
  @Prop() text: string;

  /**
   * Button variant
   */
  @Prop() variant: 'primary' | 'secondary' = 'primary';

  render() {
    return (
      <Host>
        <button class={`button button--${this.variant}`}>
          {this.text}
          <slot></slot>
        </button>
      </Host>
    );
  }
}
