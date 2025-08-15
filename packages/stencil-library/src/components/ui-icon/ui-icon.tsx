
import { Component, Host, h, Prop } from "@stencil/core";

@Component({
  tag: "ui-icon",
  styleUrl: "ui-icon.css",
  shadow: true,
})
export class UiIcon {
  @Prop() name: string;
  @Prop() size: "small" | "medium" | "large" = "medium";
  @Prop() color: string = "currentColor";

  render() {
    return (
      <Host>
        <svg class={`icon icon--${this.size}`} fill={this.color}>
          <use href={`#${this.name}`}></use>
        </svg>
      </Host>
    );
  }
}
