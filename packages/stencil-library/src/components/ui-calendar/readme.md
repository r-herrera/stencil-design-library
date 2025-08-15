# ui-calendar



<!-- Auto Generated Below -->


## Properties

| Property       | Attribute       | Description | Type                                                          | Default      |
| -------------- | --------------- | ----------- | ------------------------------------------------------------- | ------------ |
| `events`       | `events`        |             | `{ id: string; title: string; date: Date; type?: string; }[]` | `[]`         |
| `maxDate`      | `max-date`      |             | `Date`                                                        | `undefined`  |
| `minDate`      | `min-date`      |             | `Date`                                                        | `undefined`  |
| `selectedDate` | `selected-date` |             | `Date`                                                        | `new Date()` |


## Events

| Event        | Description | Type                |
| ------------ | ----------- | ------------------- |
| `dateSelect` |             | `CustomEvent<Date>` |
| `eventClick` |             | `CustomEvent<any>`  |


## Dependencies

### Depends on

- [ui-button-enhanced](../ui-button-enhanced)
- [ui-icon](../ui-icon)

### Graph
```mermaid
graph TD;
  ui-calendar --> ui-button-enhanced
  ui-calendar --> ui-icon
  ui-button-enhanced --> ui-spinner
  ui-button-enhanced --> ui-icon
  style ui-calendar fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
