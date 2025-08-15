# ui-search-bar



<!-- Auto Generated Below -->


## Properties

| Property      | Attribute      | Description | Type      | Default       |
| ------------- | -------------- | ----------- | --------- | ------------- |
| `loading`     | `loading`      |             | `boolean` | `false`       |
| `placeholder` | `placeholder`  |             | `string`  | `"Search..."` |
| `showFilters` | `show-filters` |             | `boolean` | `false`       |
| `suggestions` | `suggestions`  |             | `any[]`   | `[]`          |


## Events

| Event              | Description | Type                  |
| ------------------ | ----------- | --------------------- |
| `searchQuery`      |             | `CustomEvent<string>` |
| `suggestionSelect` |             | `CustomEvent<any>`    |


## Dependencies

### Depends on

- [ui-icon](../ui-icon)
- [ui-spinner](../ui-spinner)
- [ui-button-enhanced](../ui-button-enhanced)
- [ui-card](../ui-card)

### Graph
```mermaid
graph TD;
  ui-search-bar --> ui-icon
  ui-search-bar --> ui-spinner
  ui-search-bar --> ui-button-enhanced
  ui-search-bar --> ui-card
  ui-button-enhanced --> ui-spinner
  ui-button-enhanced --> ui-icon
  ui-card --> ui-spinner
  style ui-search-bar fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
