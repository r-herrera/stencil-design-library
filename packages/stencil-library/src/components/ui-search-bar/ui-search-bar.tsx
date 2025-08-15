
import { Component, Host, h, Prop, State, Event, EventEmitter } from "@stencil/core";

@Component({
  tag: "ui-search-bar",
  styleUrl: "ui-search-bar.css",
  shadow: true,
})
export class UiSearchBar {
  @Prop() placeholder: string = "Search...";
  @Prop() suggestions: Array<any> = [];
  @Prop() loading: boolean = false;
  @Prop() showFilters: boolean = false;
  @State() query: string = "";
  @State() showSuggestions: boolean = false;
  @State() selectedIndex: number = -1;
  @State() filtersOpen: boolean = false;
  @Event() searchQuery: EventEmitter<string>;
  @Event() suggestionSelect: EventEmitter<any>;

  private handleInput = (e: Event) => {
    const target = e.target as HTMLInputElement;
    this.query = target.value;
    this.showSuggestions = this.query.length > 0 && this.suggestions.length > 0;
    this.selectedIndex = -1;
    this.searchQuery.emit(this.query);
  };

  private handleKeyDown = (e: KeyboardEvent) => {
    if (!this.showSuggestions) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        this.selectedIndex = Math.min(this.selectedIndex + 1, this.suggestions.length - 1);
        break;
      case "ArrowUp":
        e.preventDefault();
        this.selectedIndex = Math.max(this.selectedIndex - 1, -1);
        break;
      case "Enter":
        e.preventDefault();
        if (this.selectedIndex >= 0) {
          this.selectSuggestion(this.suggestions[this.selectedIndex]);
        }
        break;
      case "Escape":
        this.showSuggestions = false;
        this.selectedIndex = -1;
        break;
    }
  };

  private selectSuggestion = (suggestion: any) => {
    this.query = suggestion.title || suggestion.label || suggestion;
    this.showSuggestions = false;
    this.selectedIndex = -1;
    this.suggestionSelect.emit(suggestion);
  };

  private toggleFilters = () => {
    this.filtersOpen = !this.filtersOpen;
  };

  render() {
    return (
      <Host>
        <div class="search-bar">
          <div class="search-bar__input-container">
            <ui-icon name="search" size="medium" color="#6b7280" class="search-bar__icon"></ui-icon>
            
            <input
              type="text"
              class="search-bar__input"
              placeholder={this.placeholder}
              value={this.query}
              onInput={this.handleInput}
              onKeyDown={this.handleKeyDown}
              onFocus={() => this.showSuggestions = this.query.length > 0 && this.suggestions.length > 0}
              onBlur={() => setTimeout(() => this.showSuggestions = false, 200)}
            />

            {this.loading && (
              <div class="search-bar__loading">
                <ui-spinner size="small"></ui-spinner>
              </div>
            )}

            {this.query && (
              <ui-button-enhanced
                variant="secondary"
                size="small"
                icon="x"
                class="search-bar__clear"
                onClick={() => {
                  this.query = "";
                  this.showSuggestions = false;
                  this.searchQuery.emit("");
                }}
              ></ui-button-enhanced>
            )}

            {this.showFilters && (
              <ui-button-enhanced
                variant="secondary"
                size="small"
                icon="filter"
                class="search-bar__filters"
                onClick={this.toggleFilters}
              >
                Filters
              </ui-button-enhanced>
            )}
          </div>

          {this.showSuggestions && this.suggestions.length > 0 && (
            <div class="search-bar__suggestions">
              {this.suggestions.map((suggestion, index) => (
                <div
                  class={`search-bar__suggestion ${index === this.selectedIndex ? "search-bar__suggestion--selected" : ""}`}
                  onClick={() => this.selectSuggestion(suggestion)}
                >
                  <ui-icon name="search" size="small" color="#9ca3af"></ui-icon>
                  <div class="search-bar__suggestion-content">
                    <div class="search-bar__suggestion-title">
                      {suggestion.title || suggestion.label || suggestion}
                    </div>
                    {suggestion.description && (
                      <div class="search-bar__suggestion-desc">
                        {suggestion.description}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {this.filtersOpen && (
            <ui-card class="search-bar__filters-panel">
              <h4>Search Filters</h4>
              <slot name="filters">
                <p>Filter options would go here...</p>
              </slot>
            </ui-card>
          )}
        </div>
      </Host>
    );
  }
}
