import { Component, Host, h, Prop, Event, EventEmitter } from '@stencil/core';

@Component({
  tag: 'ui-button',
  styleUrl: 'ui-button.css',
  shadow: true,
})
export class UiButton {
  /**
   * Button text
   */
  @Prop() text: string;

  /**
   * Button variant
   */
  @Prop() variant: 'primary' | 'secondary' | 'danger' = 'primary';

  /**
   * Button click event
   */
  @Event() buttonClick: EventEmitter<MouseEvent>;

  private handleClick = (event: MouseEvent) => {
    this.buttonClick.emit(event);
  };

  render() {
    return (
      <Host>
        <button
          class={`btn btn--${this.variant}`}
          onClick={this.handleClick}
        >
          {this.text}
          <slot></slot>
        </button>
      </Host>
    );
  }
}
