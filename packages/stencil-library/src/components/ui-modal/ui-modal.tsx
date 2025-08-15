
import { Component, Host, h, Prop, Event, EventEmitter, Listen, State } from "@stencil/core";

@Component({
  tag: "ui-modal",
  styleUrl: "ui-modal.css",
  shadow: true,
})
export class UiModal {
  @Prop() open: boolean = false;
  @Prop() modalTitle: string;
  @Prop() size: "small" | "medium" | "large" = "medium";
  @Prop() closable: boolean = true;
  @Event() modalClose: EventEmitter<void>;
  @State() isClosing: boolean = false;

  @Listen("keydown", { target: "document" })
  handleKeyDown(ev: KeyboardEvent) {
    if (ev.key === "Escape" && this.open && this.closable) {
      this.handleClose();
    }
  }

  private handleClose = () => {
    this.isClosing = true;
    setTimeout(() => {
      this.modalClose.emit();
      this.isClosing = false;
    }, 200);
  };

  private handleBackdropClick = (event: Event) => {
    if (event.target === event.currentTarget && this.closable) {
      this.handleClose();
    }
  };

  render() {
    if (!this.open) return null;

    return (
      <Host>
        <div class={`modal-backdrop ${this.isClosing ? "modal-backdrop--closing" : ""}`} onClick={this.handleBackdropClick}>
          <div class={`modal modal--${this.size} ${this.isClosing ? "modal--closing" : ""}`}>
            <div class="modal__header">
              {this.modalTitle && <h2 class="modal__title">{this.modalTitle}</h2>}
              {this.closable && (
                <ui-button-enhanced variant="secondary" size="small" icon="close" onClick={this.handleClose}>
                  Close
                </ui-button-enhanced>
              )}
            </div>
            <div class="modal__body">
              <slot></slot>
            </div>
            <div class="modal__footer">
              <slot name="footer"></slot>
            </div>
          </div>
        </div>
      </Host>
    );
  }
}
