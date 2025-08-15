import { Component, Host, h, Prop, Event, EventEmitter } from '@stencil/core';

@Component({
  tag: 'test-component-18',
  styleUrl: 'test-component-18.css',
  shadow: true,
})
export class TestComponent18 {
  /**
   * Component title
   */
  @Prop() title: string = 'Test Component 18';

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
      this.componentClick.emit({id: 18});
    }
  };

  render() {
    return (
      <Host>
        <div class={`component component--${this.size} ${this.disabled ? 'component--disabled' : ''}`}>
          <h3>{this.title}</h3>
          <button onClick={this.handleClick} disabled={this.disabled}>
            Click me ({18})
          </button>
          <slot></slot>
        </div>
      </Host>
    );
  }
}
