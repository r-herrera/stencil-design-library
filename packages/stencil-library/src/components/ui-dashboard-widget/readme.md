# ui-dashboard-widget



<!-- Auto Generated Below -->


## Properties

| Property     | Attribute     | Description | Type                          | Default     |
| ------------ | ------------- | ----------- | ----------------------------- | ----------- |
| `actionText` | `action-text` |             | `string`                      | `undefined` |
| `icon`       | `icon`        |             | `string`                      | `undefined` |
| `loading`    | `loading`     |             | `boolean`                     | `false`     |
| `subtitle`   | `subtitle`    |             | `string`                      | `undefined` |
| `title`      | `title`       |             | `string`                      | `undefined` |
| `trend`      | `trend`       |             | `"down" \| "neutral" \| "up"` | `"neutral"` |
| `trendValue` | `trend-value` |             | `string`                      | `undefined` |
| `value`      | `value`       |             | `number \| string`            | `undefined` |


## Dependencies

### Depends on

- [ui-card](../ui-card)
- [ui-icon](../ui-icon)
- [ui-button-enhanced](../ui-button-enhanced)
- [ui-spinner](../ui-spinner)

### Graph
```mermaid
graph TD;
  ui-dashboard-widget --> ui-card
  ui-dashboard-widget --> ui-icon
  ui-dashboard-widget --> ui-button-enhanced
  ui-dashboard-widget --> ui-spinner
  ui-card --> ui-spinner
  ui-button-enhanced --> ui-spinner
  ui-button-enhanced --> ui-icon
  style ui-dashboard-widget fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
