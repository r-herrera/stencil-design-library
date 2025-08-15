
import { Component, Host, h, Prop, Event, EventEmitter, State } from "@stencil/core";

@Component({
  tag: "ui-input-field",
  styleUrl: "ui-input-field.css",
  shadow: true,
})
export class UiInputField {
  @Prop() label: string;
  @Prop() placeholder: string;
  @Prop() type: string = "text";
  @Prop() required: boolean = false;
  @Prop() disabled: boolean = false;
  @Prop() error: string;
  @Prop() icon: string;
  @Prop() value: string = "";
  @State() focused: boolean = false;
  @Event() inputChange: EventEmitter<string>;

  private handleInput = (event: Event) => {
    const target = event.target as HTMLInputElement;
    this.inputChange.emit(target.value);
  };

  render() {
    return (
      <Host>
        <div class="field">
          {this.label && <label class="field__label">{this.label}{this.required && <span class="required">*</span>}</label>}
          <div class={`field__input-wrapper ${this.error ? "field__input-wrapper--error" : ""} ${this.focused ? "field__input-wrapper--focused" : ""}`}>
            {this.icon && <ui-icon name={this.icon} size="small" color="#6c757d"></ui-icon>}
            <input
              type={this.type}
              placeholder={this.placeholder}
              disabled={this.disabled}
              required={this.required}
              value={this.value}
              onInput={this.handleInput}
              onFocus={() => this.focused = true}
              onBlur={() => this.focused = false}
              class="field__input"
            />
          </div>
          {this.error && <span class="field__error">{this.error}</span>}
        </div>
      </Host>
    );
  }
}
