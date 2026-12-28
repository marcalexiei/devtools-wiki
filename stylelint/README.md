# Stylelint rules

Rules for what Stylelint and `stylelint-scss` can't check, turned on in [`stylelint.config.ts`](../stylelint.config.ts).

<!-- begin auto-generated rules list -->

Key: ✅ in the strict config, 🔧 can be fixed automatically.

| Rule                                                                | Description                                                                                       | ✅  | 🔧  |
| :------------------------------------------------------------------ | :------------------------------------------------------------------------------------------------ | :-: | :-: |
| [`motion-no-preference`](./rules/motion-no-preference.md)           | Require transitions and animations to be inside `@media (prefers-reduced-motion: no-preference)`. | ✅  | 🔧  |
| [`theme-no-missing-property`](./rules/theme-no-missing-property.md) | Disallow custom properties that are set for one `[data-theme]` but not for the others.            | ✅  |     |

<!-- end auto-generated rules list -->

[stylelint-doc-generator](https://github.com/marcalexiei/stylelint-doc-generator) writes the list above, and the notices in the rules' docs.
