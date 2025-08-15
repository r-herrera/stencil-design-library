# ui-navbar



<!-- Auto Generated Below -->


## Properties

| Property     | Attribute     | Description | Type                                                                                               | Default     |
| ------------ | ------------- | ----------- | -------------------------------------------------------------------------------------------------- | ----------- |
| `brand`      | `brand`       |             | `string`                                                                                           | `undefined` |
| `brandIcon`  | `brand-icon`  |             | `string`                                                                                           | `undefined` |
| `menuItems`  | `menu-items`  |             | `{ label: string; href?: string; icon?: string; submenu?: { label: string; href: string; }[]; }[]` | `[]`        |
| `userAvatar` | `user-avatar` |             | `string`                                                                                           | `undefined` |
| `userMenu`   | `user-menu`   |             | `boolean`                                                                                          | `true`      |
| `userName`   | `user-name`   |             | `string`                                                                                           | `"User"`    |


## Dependencies

### Depends on

- [ui-icon](../ui-icon)
- [ui-button-enhanced](../ui-button-enhanced)

### Graph
```mermaid
graph TD;
  ui-navbar --> ui-icon
  ui-navbar --> ui-button-enhanced
  ui-button-enhanced --> ui-spinner
  ui-button-enhanced --> ui-icon
  style ui-navbar fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
