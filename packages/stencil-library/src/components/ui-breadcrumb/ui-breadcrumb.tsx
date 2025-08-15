
import { Component, Host, h, Prop, Event, EventEmitter } from "@stencil/core";

@Component({
  tag: "ui-breadcrumb",
  styleUrl: "ui-breadcrumb.css",
  shadow: true,
})
export class UiBreadcrumb {
  @Prop() items: Array<{label: string, href?: string, icon?: string}> = [];
  @Prop() separator: string = "chevron-right";
  @Prop() maxVisible: number = 5;
  @Event() itemClick: EventEmitter<{item: any, index: number}>;

  private handleItemClick = (item: any, index: number, e: Event) => {
    if (!item.href) {
      e.preventDefault();
    }
    this.itemClick.emit({ item, index });
  };

  private renderItem = (item: any, index: number, isLast: boolean) => {
    const Tag = item.href ? "a" : "span";
    
    return (
      <div class="breadcrumb__item">
        <Tag
          href={item.href}
          class={`breadcrumb__link ${!item.href ? "breadcrumb__link--disabled" : ""} ${isLast ? "breadcrumb__link--current" : ""}`}
          onClick={(e) => this.handleItemClick(item, index, e)}
        >
          {item.icon && (
            <ui-icon name={item.icon} size="small" class="breadcrumb__icon"></ui-icon>
          )}
          <span>{item.label}</span>
        </Tag>
        
        {!isLast && (
          <ui-icon 
            name={this.separator} 
            size="small" 
            color="#9ca3af"
            class="breadcrumb__separator"
          ></ui-icon>
        )}
      </div>
    );
  };

  render() {
    if (!this.items || this.items.length === 0) {
      return <Host></Host>;
    }

    let displayItems = this.items;
    let showEllipsis = false;

    // Handle overflow with ellipsis
    if (this.items.length > this.maxVisible) {
      showEllipsis = true;
      displayItems = [
        this.items[0], // Always show first
        ...this.items.slice(-3) // Show last 3
      ];
    }

    return (
      <Host>
        <nav class="breadcrumb">
          <ol class="breadcrumb__list">
            {/* First item */}
            <li class="breadcrumb__list-item">
              {this.renderItem(displayItems[0], 0, displayItems.length === 1)}
            </li>

            {/* Ellipsis if needed */}
            {showEllipsis && displayItems.length > 1 && (
              <li class="breadcrumb__list-item">
                <div class="breadcrumb__item">
                  <ui-button-enhanced
                    variant="secondary"
                    size="small"
                    icon="more-horizontal"
                    class="breadcrumb__ellipsis"
                  ></ui-button-enhanced>
                  <ui-icon 
                    name={this.separator} 
                    size="small" 
                    color="#9ca3af"
                    class="breadcrumb__separator"
                  ></ui-icon>
                </div>
              </li>
            )}

            {/* Remaining items */}
            {displayItems.slice(1).map((item, index) => (
              <li class="breadcrumb__list-item">
                {this.renderItem(item, index + 1, index === displayItems.length - 2)}
              </li>
            ))}
          </ol>
        </nav>
      </Host>
    );
  }
}
