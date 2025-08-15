# ui-file-upload



<!-- Auto Generated Below -->


## Properties

| Property   | Attribute   | Description | Type      | Default                     |
| ---------- | ----------- | ----------- | --------- | --------------------------- |
| `accept`   | `accept`    |             | `string`  | `"image/*,application/pdf"` |
| `maxFiles` | `max-files` |             | `number`  | `5`                         |
| `maxSize`  | `max-size`  |             | `number`  | `10 * 1024 * 1024`          |
| `multiple` | `multiple`  |             | `boolean` | `false`                     |


## Events

| Event           | Description | Type                  |
| --------------- | ----------- | --------------------- |
| `fileRemoved`   |             | `CustomEvent<string>` |
| `filesSelected` |             | `CustomEvent<File[]>` |


## Dependencies

### Depends on

- [ui-icon](../ui-icon)
- [ui-button-enhanced](../ui-button-enhanced)
- [ui-card](../ui-card)
- [ui-spinner](../ui-spinner)

### Graph
```mermaid
graph TD;
  ui-file-upload --> ui-icon
  ui-file-upload --> ui-button-enhanced
  ui-file-upload --> ui-card
  ui-file-upload --> ui-spinner
  ui-button-enhanced --> ui-spinner
  ui-button-enhanced --> ui-icon
  ui-card --> ui-spinner
  style ui-file-upload fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
