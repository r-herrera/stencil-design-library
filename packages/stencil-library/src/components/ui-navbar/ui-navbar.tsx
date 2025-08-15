
import { Component, Host, h, Prop, State } from "@stencil/core";

@Component({
  tag: "ui-navbar",
  styleUrl: "ui-navbar.css",
  shadow: true,
})
export class UiNavbar {
  @Prop() brand: string;
  @Prop() brandIcon: string;
  @Prop() menuItems: Array<{label: string, href?: string, icon?: string, submenu?: Array<{label: string, href: string}>}> = [];
  @Prop() userMenu: boolean = true;
  @Prop() userName: string = "User";
  @Prop() userAvatar: string;
  @State() mobileMenuOpen: boolean = false;
  @State() userMenuOpen: boolean = false;
  @State() activeSubmenu: string;

  private toggleMobileMenu = () => {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  };

  private toggleUserMenu = () => {
    this.userMenuOpen = !this.userMenuOpen;
  };

  private toggleSubmenu = (label: string) => {
    this.activeSubmenu = this.activeSubmenu === label ? null : label;
  };

  render() {
    return (
      <Host>
        <nav class="navbar">
          <div class="navbar__container">
            {/* Brand */}
            <div class="navbar__brand">
              {this.brandIcon && <ui-icon name={this.brandIcon} size="medium" color="#007cba"></ui-icon>}
              <span class="navbar__brand-text">{this.brand}</span>
            </div>

            {/* Desktop Menu */}
            <div class="navbar__menu navbar__menu--desktop">
              {this.menuItems.map(item => (
                <div class="navbar__item">
                  <a href={item.href} class="navbar__link">
                    {item.icon && <ui-icon name={item.icon} size="small"></ui-icon>}
                    <span>{item.label}</span>
                    {item.submenu && <ui-icon name="chevron-down" size="small"></ui-icon>}
                  </a>
                  {item.submenu && (
                    <div class="navbar__submenu">
                      {item.submenu.map(subItem => (
                        <a href={subItem.href} class="navbar__submenu-link">
                          {subItem.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* User Menu & Mobile Toggle */}
            <div class="navbar__actions">
              {this.userMenu && (
                <div class={`navbar__user ${this.userMenuOpen ? "navbar__user--open" : ""}`}>
                  <button class="navbar__user-toggle" onClick={this.toggleUserMenu}>
                    {this.userAvatar ? (
                      <img src={this.userAvatar} alt={this.userName} class="navbar__avatar" />
                    ) : (
                      <ui-icon name="user" size="medium"></ui-icon>
                    )}
                    <span class="navbar__user-name">{this.userName}</span>
                    <ui-icon name="chevron-down" size="small"></ui-icon>
                  </button>
                  
                  <div class="navbar__user-menu">
                    <a href="/profile" class="navbar__user-link">
                      <ui-icon name="user" size="small"></ui-icon>
                      Profile
                    </a>
                    <a href="/settings" class="navbar__user-link">
                      <ui-icon name="settings" size="small"></ui-icon>
                      Settings
                    </a>
                    <a href="/logout" class="navbar__user-link">
                      <ui-icon name="logout" size="small"></ui-icon>
                      Logout
                    </a>
                  </div>
                </div>
              )}

              <ui-button-enhanced
                variant="secondary"
                size="small"
                icon="menu"
                class="navbar__mobile-toggle"
                onClick={this.toggleMobileMenu}
              >
                Menu
              </ui-button-enhanced>
            </div>
          </div>

          {/* Mobile Menu */}
          {this.mobileMenuOpen && (
            <div class="navbar__mobile-menu">
              {this.menuItems.map(item => (
                <div class="navbar__mobile-item">
                  <a href={item.href} class="navbar__mobile-link">
                    {item.icon && <ui-icon name={item.icon} size="small"></ui-icon>}
                    {item.label}
                  </a>
                  {item.submenu && (
                    <div>
                      <button 
                        class="navbar__mobile-submenu-toggle"
                        onClick={() => this.toggleSubmenu(item.label)}
                      >
                        <ui-icon name="chevron-down" size="small"></ui-icon>
                      </button>
                      {this.activeSubmenu === item.label && (
                        <div class="navbar__mobile-submenu">
                          {item.submenu.map(subItem => (
                            <a href={subItem.href} class="navbar__mobile-submenu-link">
                              {subItem.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </nav>
      </Host>
    );
  }
}
