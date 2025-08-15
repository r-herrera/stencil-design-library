# ui-breadcrumb



<!-- Auto Generated Below -->


## Properties

| Property     | Attribute     | Description | Type                                                 | Default           |
| ------------ | ------------- | ----------- | ---------------------------------------------------- | ----------------- |
| `items`      | `items`       |             | `{ label: string; href?: string; icon?: string; }[]` | `[]`              |
| `maxVisible` | `max-visible` |             | `number`                                             | `5`               |
| `separator`  | `separator`   |             | `string`                                             | `"chevron-right"` |


## Events

| Event       | Description | Type                                         |
| ----------- | ----------- | -------------------------------------------- |
| `itemClick` |             | `CustomEvent<{ item: any; index: number; }>` |


## Dependencies

### Depends on

- [ui-icon](../ui-icon)
- [ui-button-enhanced](../ui-button-enhanced)

### Graph
```mermaid
graph TD;
  ui-breadcrumb --> ui-icon
  ui-breadcrumb --> ui-button-enhanced
  ui-button-enhanced --> ui-spinner
  ui-button-enhanced --> ui-icon
  style ui-breadcrumb fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
