# ui-button-enhanced



<!-- Auto Generated Below -->


## Properties

| Property       | Attribute       | Description | Type                                   | Default     |
| -------------- | --------------- | ----------- | -------------------------------------- | ----------- |
| `disabled`     | `disabled`      |             | `boolean`                              | `false`     |
| `icon`         | `icon`          |             | `string`                               | `undefined` |
| `iconPosition` | `icon-position` |             | `"left" \| "right"`                    | `"left"`    |
| `loading`      | `loading`       |             | `boolean`                              | `false`     |
| `size`         | `size`          |             | `"large" \| "medium" \| "small"`       | `"medium"`  |
| `variant`      | `variant`       |             | `"danger" \| "primary" \| "secondary"` | `"primary"` |


## Events

| Event         | Description | Type                |
| ------------- | ----------- | ------------------- |
| `buttonClick` |             | `CustomEvent<void>` |


## Dependencies

### Used by

 - [ui-breadcrumb](../ui-breadcrumb)
 - [ui-calendar](../ui-calendar)
 - [ui-dashboard-widget](../ui-dashboard-widget)
 - [ui-file-upload](../ui-file-upload)
 - [ui-form](../ui-form)
 - [ui-modal](../ui-modal)
 - [ui-navbar](../ui-navbar)
 - [ui-search-bar](../ui-search-bar)
 - [ui-toast](../ui-toast)

### Depends on

- [ui-spinner](../ui-spinner)
- [ui-icon](../ui-icon)

### Graph
```mermaid
graph TD;
  ui-button-enhanced --> ui-spinner
  ui-button-enhanced --> ui-icon
  ui-breadcrumb --> ui-button-enhanced
  ui-calendar --> ui-button-enhanced
  ui-dashboard-widget --> ui-button-enhanced
  ui-file-upload --> ui-button-enhanced
  ui-form --> ui-button-enhanced
  ui-modal --> ui-button-enhanced
  ui-navbar --> ui-button-enhanced
  ui-search-bar --> ui-button-enhanced
  ui-toast --> ui-button-enhanced
  style ui-button-enhanced fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
