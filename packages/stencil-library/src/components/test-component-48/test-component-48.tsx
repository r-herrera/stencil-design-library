import { Component, Host, h, Prop, Event, EventEmitter } from '@stencil/core';

@Component({
  tag: 'test-component-48',
  styleUrl: 'test-component-48.css',
  shadow: true,
})
export class TestComponent48 {
  /**
   * Component title
   */
  @Prop() title: string = 'Test Component 48';

  /**
   * Component size
   */
  @Prop() size: 'small' | 'medium' | 'large' = 'medium';

  /**
   * Disabled state
   */
  @Prop() disabled: boolean = false;

  /**
   * Click event
   */
  @Event() componentClick: EventEmitter<{id: number}>;

  private handleClick = () => {
    if (!this.disabled) {
      this.componentClick.emit({id: 48});
    }
  };

  render() {
    return (
      <Host>
        <div class={`component component--${this.size} ${this.disabled ? 'component--disabled' : ''}`}>
          <h3>{this.title}</h3>
          <button onClick={this.handleClick} disabled={this.disabled}>
            Click me ({48})
          </button>
          <slot></slot>
        </div>
      </Host>
    );
  }
}
