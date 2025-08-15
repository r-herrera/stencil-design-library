import { Component, Host, h, Prop, Event, EventEmitter } from '@stencil/core';

@Component({
  tag: 'test-component-23',
  styleUrl: 'test-component-23.css',
  shadow: true,
})
export class TestComponent23 {
  /**
   * Component title
   */
  @Prop() title: string = 'Test Component 23';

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
      this.componentClick.emit({id: 23});
    }
  };

  render() {
    return (
      <Host>
        <div class={`component component--${this.size} ${this.disabled ? 'component--disabled' : ''}`}>
          <h3>{this.title}</h3>
          <button onClick={this.handleClick} disabled={this.disabled}>
            Click me ({23})
          </button>
          <slot></slot>
        </div>
      </Host>
    );
  }
}
