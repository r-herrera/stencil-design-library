
import { Component, Host, h, Prop, Event, EventEmitter } from "@stencil/core";

@Component({
  tag: "ui-button-enhanced",
  styleUrl: "ui-button-enhanced.css",
  shadow: true,
})
export class UiButtonEnhanced {
  @Prop() variant: "primary" | "secondary" | "danger" = "primary";
  @Prop() size: "small" | "medium" | "large" = "medium";
  @Prop() disabled: boolean = false;
  @Prop() loading: boolean = false;
  @Prop() icon: string;
  @Prop() iconPosition: "left" | "right" = "left";
  @Event() buttonClick: EventEmitter<void>;

  private handleClick = () => {
    if (!this.disabled && !this.loading) {
      this.buttonClick.emit();
    }
  };

  render() {
    return (
      <Host>
        <button 
          class={`btn btn--${this.variant} btn--${this.size}`}
          disabled={this.disabled || this.loading}
          onClick={this.handleClick}
        >
          {this.loading && <ui-spinner size="small" color="currentColor"></ui-spinner>}
          {!this.loading && this.icon && this.iconPosition === "left" && <ui-icon name={this.icon} size="small"></ui-icon>}
          <span class="btn__text">
            <slot></slot>
          </span>
          {!this.loading && this.icon && this.iconPosition === "right" && <ui-icon name={this.icon} size="small"></ui-icon>}
        </button>
      </Host>
    );
  }
}
