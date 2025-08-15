
import { Component, Host, h, Prop, State, Event, EventEmitter, Element } from "@stencil/core";

@Component({
  tag: "ui-toast",
  styleUrl: "ui-toast.css",
  shadow: true,
})
export class UiToast {
  @Element() el: HTMLElement;
  @Prop() message: string;
  @Prop() title: string;
  @Prop() type: "success" | "error" | "warning" | "info" = "info";
  @Prop() duration: number = 5000;
  @Prop() dismissible: boolean = true;
  @Prop() showProgress: boolean = true;
  @Prop() actions: Array<{label: string, action: string}> = [];
  @State() visible: boolean = true;
  @State() progress: number = 100;
  @Event() toastDismiss: EventEmitter<void>;
  @Event() toastAction: EventEmitter<string>;

  private progressInterval: number;
  private hideTimeout: number;

  componentDidLoad() {
    if (this.duration > 0) {
      this.startProgress();
      this.hideTimeout = window.setTimeout(() => {
        this.dismiss();
      }, this.duration);
    }
  }

  disconnectedCallback() {
    if (this.progressInterval) {
      clearInterval(this.progressInterval);
    }
    if (this.hideTimeout) {
      clearTimeout(this.hideTimeout);
    }
  }

  private startProgress = () => {
    if (!this.showProgress || this.duration <= 0) return;

    const interval = 50; // Update every 50ms
    const decrement = (interval / this.duration) * 100;

    this.progressInterval = window.setInterval(() => {
      this.progress = Math.max(0, this.progress - decrement);
      if (this.progress <= 0) {
        clearInterval(this.progressInterval);
      }
    }, interval);
  };

  private dismiss = () => {
    this.visible = false;
    setTimeout(() => {
      this.toastDismiss.emit();
    }, 300); // Wait for animation
  };

  private handleAction = (actionKey: string) => {
    this.toastAction.emit(actionKey);
  };

  private getIcon = () => {
    switch (this.type) {
      case "success": return "check-circle";
      case "error": return "x-circle";
      case "warning": return "alert-triangle";
      case "info": 
      default: return "info-circle";
    }
  };

  render() {
    return (
      <Host>
        <div class={`toast toast--${this.type} ${this.visible ? "toast--visible" : "toast--hidden"}`}>
          <div class="toast__content">
            <div class="toast__icon">
              <ui-icon name={this.getIcon()} size="medium"></ui-icon>
            </div>
            
            <div class="toast__message">
              {this.title && <h4 class="toast__title">{this.title}</h4>}
              <p class="toast__text">{this.message}</p>
            </div>

            {this.actions.length > 0 && (
              <div class="toast__actions">
                {this.actions.map(action => (
                  <ui-button-enhanced
                    variant="secondary"
                    size="small"
                    onClick={() => this.handleAction(action.action)}
                  >
                    {action.label}
                  </ui-button-enhanced>
                ))}
              </div>
            )}

            {this.dismissible && (
              <ui-button-enhanced
                variant="secondary"
                size="small"
                icon="x"
                class="toast__dismiss"
                onClick={this.dismiss}
              ></ui-button-enhanced>
            )}
          </div>

          {this.showProgress && this.duration > 0 && (
            <div class="toast__progress">
              <div 
                class="toast__progress-bar"
                style={{width: `${this.progress}%`}}
              ></div>
            </div>
          )}
        </div>
      </Host>
    );
  }
}
