
import { Component, Host, h, Prop } from "@stencil/core";

@Component({
  tag: "ui-avatar-group",
  styleUrl: "ui-avatar-group.css",
  shadow: true,
})
export class UiAvatarGroup {
  @Prop() users: Array<{name: string, avatar?: string, initials?: string}> = [];
  @Prop() max: number = 5;
  @Prop() size: "small" | "medium" | "large" = "medium";
  @Prop() showNames: boolean = false;

  private renderAvatar = (user: any, _index: number) => {
    return (
      <div class={`avatar-group__avatar avatar-group__avatar--${this.size}`} title={user.name}>
        {user.avatar ? (
          <img src={user.avatar} alt={user.name} class="avatar-group__image" />
        ) : (
          <div class="avatar-group__initials">
            {user.initials || user.name.charAt(0).toUpperCase()}
          </div>
        )}
      </div>
    );
  };

  render() {
    if (!this.users || this.users.length === 0) {
      return <Host></Host>;
    }

    const visibleUsers = this.users.slice(0, this.max);
    const remainingCount = this.users.length - this.max;
    const hasOverflow = remainingCount > 0;

    return (
      <Host>
        <div class={`avatar-group avatar-group--${this.size}`}>
          <div class="avatar-group__avatars">
            {visibleUsers.map((user, index) => this.renderAvatar(user, index))}
            
            {hasOverflow && (
              <div class={`avatar-group__overflow avatar-group__overflow--${this.size}`}>
                <span class="avatar-group__overflow-count">+{remainingCount}</span>
              </div>
            )}
          </div>

          {this.showNames && (
            <div class="avatar-group__names">
              <span class="avatar-group__names-text">
                {visibleUsers.map(user => user.name).join(", ")}
                {hasOverflow && ` and ${remainingCount} more`}
              </span>
            </div>
          )}
        </div>
      </Host>
    );
  }
}
