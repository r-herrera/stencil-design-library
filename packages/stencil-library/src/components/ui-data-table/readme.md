# ui-data-table



<!-- Auto Generated Below -->


## Properties

| Property     | Attribute    | Description | Type                                                    | Default |
| ------------ | ------------ | ----------- | ------------------------------------------------------- | ------- |
| `columns`    | `columns`    |             | `{ key: string; label: string; sortable?: boolean; }[]` | `[]`    |
| `data`       | `data`       |             | `any[]`                                                 | `[]`    |
| `loading`    | `loading`    |             | `boolean`                                               | `false` |
| `selectable` | `selectable` |             | `boolean`                                               | `false` |


## Events

| Event        | Description | Type                                                  |
| ------------ | ----------- | ----------------------------------------------------- |
| `columnSort` |             | `CustomEvent<{ column: string; direction: string; }>` |
| `rowSelect`  |             | `CustomEvent<any>`                                    |


## Dependencies

### Depends on

- [ui-spinner](../ui-spinner)
- [ui-icon](../ui-icon)

### Graph
```mermaid
graph TD;
  ui-data-table --> ui-spinner
  ui-data-table --> ui-icon
  style ui-data-table fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
