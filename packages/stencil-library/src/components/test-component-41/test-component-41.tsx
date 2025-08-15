import { Component, Host, h, Prop, Event, EventEmitter } from '@stencil/core';

@Component({
  tag: 'test-component-41',
  styleUrl: 'test-component-41.css',
  shadow: true,
})
export class TestComponent41 {
  /**
   * Component title
   */
  @Prop() title: string = 'Test Component 41';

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
      this.componentClick.emit({id: 41});
    }
  };

  render() {
    return (
      <Host>
        <div class={`component component--${this.size} ${this.disabled ? 'component--disabled' : ''}`}>
          <h3>{this.title}</h3>
          <button onClick={this.handleClick} disabled={this.disabled}>
            Click me ({41})
          </button>
          <slot></slot>
        </div>
      </Host>
    );
  }
}
