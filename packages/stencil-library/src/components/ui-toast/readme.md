# ui-toast



<!-- Auto Generated Below -->


## Properties

| Property       | Attribute       | Description | Type                                          | Default     |
| -------------- | --------------- | ----------- | --------------------------------------------- | ----------- |
| `actions`      | `actions`       |             | `{ label: string; action: string; }[]`        | `[]`        |
| `dismissible`  | `dismissible`   |             | `boolean`                                     | `true`      |
| `duration`     | `duration`      |             | `number`                                      | `5000`      |
| `message`      | `message`       |             | `string`                                      | `undefined` |
| `showProgress` | `show-progress` |             | `boolean`                                     | `true`      |
| `title`        | `title`         |             | `string`                                      | `undefined` |
| `type`         | `type`          |             | `"error" \| "info" \| "success" \| "warning"` | `"info"`    |


## Events

| Event          | Description | Type                  |
| -------------- | ----------- | --------------------- |
| `toastAction`  |             | `CustomEvent<string>` |
| `toastDismiss` |             | `CustomEvent<void>`   |


## Dependencies

### Depends on

- [ui-icon](../ui-icon)
- [ui-button-enhanced](../ui-button-enhanced)

### Graph
```mermaid
graph TD;
  ui-toast --> ui-icon
  ui-toast --> ui-button-enhanced
  ui-button-enhanced --> ui-spinner
  ui-button-enhanced --> ui-icon
  style ui-toast fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
