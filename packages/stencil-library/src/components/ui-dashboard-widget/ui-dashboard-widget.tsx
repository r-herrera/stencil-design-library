
import { Component, Host, h, Prop, State } from "@stencil/core";

@Component({
  tag: "ui-dashboard-widget",
  styleUrl: "ui-dashboard-widget.css",
  shadow: true,
})
export class UiDashboardWidget {
  @Prop() title: string;
  @Prop() value: string | number;
  @Prop() subtitle: string;
  @Prop() icon: string;
  @Prop() trend: "up" | "down" | "neutral" = "neutral";
  @Prop() trendValue: string;
  @Prop() loading: boolean = false;
  @Prop() actionText: string;
  @State() expanded: boolean = false;

  private toggleExpanded = () => {
    this.expanded = !this.expanded;
  };

  render() {
    return (
      <Host>
        <ui-card class="widget">
          <div class="widget__header">
            <div class="widget__icon">
              <ui-icon name={this.icon} size="large" color="#007cba"></ui-icon>
            </div>
            <div class="widget__info">
              <h3 class="widget__title">{this.title}</h3>
              {this.subtitle && <p class="widget__subtitle">{this.subtitle}</p>}
            </div>
            {this.actionText && (
              <ui-button-enhanced
                variant="secondary"
                size="small"
                icon="more"
                onClick={this.toggleExpanded}
              >
                {this.actionText}
              </ui-button-enhanced>
            )}
          </div>

          <div class="widget__content">
            {this.loading ? (
              <div class="widget__loading">
                <ui-spinner size="medium"></ui-spinner>
              </div>
            ) : (
              <div class="widget__value">
                <span class="widget__main-value">{this.value}</span>
                {this.trendValue && (
                  <div class={`widget__trend widget__trend--${this.trend}`}>
                    <ui-icon 
                      name={this.trend === "up" ? "trend-up" : this.trend === "down" ? "trend-down" : "minus"}
                      size="small"
                    ></ui-icon>
                    <span>{this.trendValue}</span>
                  </div>
                )}
              </div>
            )}

            {this.expanded && (
              <div class="widget__expanded">
                <slot name="expanded-content">
                  <p>Additional widget details would go here...</p>
                </slot>
              </div>
            )}
          </div>
        </ui-card>
      </Host>
    );
  }
}
