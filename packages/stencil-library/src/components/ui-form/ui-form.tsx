
import { Component, Host, h, Prop, Event, EventEmitter, State } from "@stencil/core";

@Component({
  tag: "ui-form",
  styleUrl: "ui-form.css",
  shadow: true,
})
export class UiForm {
  @Prop() formTitle: string;
  @Prop() loading: boolean = false;
  @Prop() submitText: string = "Submit";
  @Prop() cancelText: string = "Cancel";
  @Event() formSubmit: EventEmitter<FormData>;
  @Event() formCancel: EventEmitter<void>;
  @State() formData: any = {};

  private handleFieldChange = (field: string, value: string) => {
    this.formData = { ...this.formData, [field]: value };
  };

  private handleSubmit = (e: Event) => {
    e.preventDefault();
    if (!this.loading) {
      this.formSubmit.emit(this.formData);
    }
  };

  render() {
    return (
      <Host>
        <form class="form" onSubmit={this.handleSubmit}>
          {this.formTitle && <h2 class="form__title">{this.formTitle}</h2>}
          
          <div class="form__fields">
            <ui-input-field
              label="Name"
              placeholder="Enter your name"
              icon="user"
              required={true}
              onInputChange={(e) => this.handleFieldChange("name", e.detail)}
            ></ui-input-field>
            
            <ui-input-field
              label="Email"
              type="email"
              placeholder="Enter your email"
              icon="mail"
              required={true}
              onInputChange={(e) => this.handleFieldChange("email", e.detail)}
            ></ui-input-field>
            
            <ui-input-field
              label="Message"
              placeholder="Enter your message"
              icon="message"
              onInputChange={(e) => this.handleFieldChange("message", e.detail)}
            ></ui-input-field>
          </div>

          <div class="form__actions">
            <ui-button-enhanced
              variant="secondary"
              onClick={() => this.formCancel.emit()}
              disabled={this.loading}
            >
              {this.cancelText}
            </ui-button-enhanced>
            
            <ui-button-enhanced
              variant="primary"
              loading={this.loading}
              icon="send"
            >
              {this.submitText}
            </ui-button-enhanced>
          </div>
        </form>
      </Host>
    );
  }
}
