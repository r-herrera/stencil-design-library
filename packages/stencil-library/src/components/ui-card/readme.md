# ui-card



<!-- Auto Generated Below -->


## Properties

| Property      | Attribute     | Description | Type      | Default     |
| ------------- | ------------- | ----------- | --------- | ----------- |
| `cardTitle`   | `card-title`  |             | `string`  | `undefined` |
| `image`       | `image`       |             | `string`  | `undefined` |
| `interactive` | `interactive` |             | `boolean` | `false`     |
| `loading`     | `loading`     |             | `boolean` | `false`     |
| `subtitle`    | `subtitle`    |             | `string`  | `undefined` |


## Dependencies

### Used by

 - [ui-dashboard-widget](../ui-dashboard-widget)
 - [ui-file-upload](../ui-file-upload)
 - [ui-search-bar](../ui-search-bar)

### Depends on

- [ui-spinner](../ui-spinner)

### Graph
```mermaid
graph TD;
  ui-card --> ui-spinner
  ui-dashboard-widget --> ui-card
  ui-file-upload --> ui-card
  ui-search-bar --> ui-card
  style ui-card fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
