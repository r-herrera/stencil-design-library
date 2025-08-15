
import { Component, Host, h, Prop } from "@stencil/core";

@Component({
  tag: "ui-spinner",
  styleUrl: "ui-spinner.css",
  shadow: true,
})
export class UiSpinner {
  @Prop() size: "small" | "medium" | "large" = "medium";
  @Prop() color: string = "#007cba";

  render() {
    return (
      <Host>
        <div class={`spinner spinner--${this.size}`} style={{borderColor: `${this.color}33`, borderTopColor: this.color}}></div>
      </Host>
    );
  }
}
