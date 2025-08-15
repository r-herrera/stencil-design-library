# ui-form



<!-- Auto Generated Below -->


## Properties

| Property     | Attribute     | Description | Type      | Default     |
| ------------ | ------------- | ----------- | --------- | ----------- |
| `cancelText` | `cancel-text` |             | `string`  | `"Cancel"`  |
| `formTitle`  | `form-title`  |             | `string`  | `undefined` |
| `loading`    | `loading`     |             | `boolean` | `false`     |
| `submitText` | `submit-text` |             | `string`  | `"Submit"`  |


## Events

| Event        | Description | Type                    |
| ------------ | ----------- | ----------------------- |
| `formCancel` |             | `CustomEvent<void>`     |
| `formSubmit` |             | `CustomEvent<FormData>` |


## Dependencies

### Depends on

- [ui-input-field](../ui-input-field)
- [ui-button-enhanced](../ui-button-enhanced)

### Graph
```mermaid
graph TD;
  ui-form --> ui-input-field
  ui-form --> ui-button-enhanced
  ui-input-field --> ui-icon
  ui-button-enhanced --> ui-spinner
  ui-button-enhanced --> ui-icon
  style ui-form fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
