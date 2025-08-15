
import { Component, Host, h, Prop } from "@stencil/core";

@Component({
  tag: "ui-card",
  styleUrl: "ui-card.css",
  shadow: true,
})
export class UiCard {
  @Prop() cardTitle: string;
  @Prop() subtitle: string;
  @Prop() image: string;
  @Prop() loading: boolean = false;
  @Prop() interactive: boolean = false;

  render() {
    return (
      <Host>
        <div class={`card ${this.interactive ? "card--interactive" : ""}`}>
          {this.image && (
            <div class="card__image">
              <img src={this.image} alt={this.cardTitle} loading="lazy" />
            </div>
          )}
          <div class="card__content">
            {(this.cardTitle || this.subtitle) && (
              <div class="card__header">
                {this.cardTitle && <h3 class="card__title">{this.cardTitle}</h3>}
                {this.subtitle && <p class="card__subtitle">{this.subtitle}</p>}
              </div>
            )}
            <div class="card__body">
              <slot></slot>
            </div>
            <div class="card__footer">
              <slot name="footer"></slot>
            </div>
          </div>
          {this.loading && (
            <div class="card__loading">
              <ui-spinner size="medium"></ui-spinner>
            </div>
          )}
        </div>
      </Host>
    );
  }
}
