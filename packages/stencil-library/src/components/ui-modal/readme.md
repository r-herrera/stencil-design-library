# ui-modal



<!-- Auto Generated Below -->


## Properties

| Property     | Attribute     | Description | Type                             | Default     |
| ------------ | ------------- | ----------- | -------------------------------- | ----------- |
| `closable`   | `closable`    |             | `boolean`                        | `true`      |
| `modalTitle` | `modal-title` |             | `string`                         | `undefined` |
| `open`       | `open`        |             | `boolean`                        | `false`     |
| `size`       | `size`        |             | `"large" \| "medium" \| "small"` | `"medium"`  |


## Events

| Event        | Description | Type                |
| ------------ | ----------- | ------------------- |
| `modalClose` |             | `CustomEvent<void>` |


## Dependencies

### Depends on

- [ui-button-enhanced](../ui-button-enhanced)

### Graph
```mermaid
graph TD;
  ui-modal --> ui-button-enhanced
  ui-button-enhanced --> ui-spinner
  ui-button-enhanced --> ui-icon
  style ui-modal fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
