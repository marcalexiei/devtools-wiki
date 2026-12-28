# Devtools Wiki

[![CI](https://img.shields.io/github/actions/workflow/status/marcalexiei/devtools-wiki/ci.yml?style=for-the-badge&logo=github&event=push&label=CI)](https://github.com/marcalexiei/devtools-wiki/actions/workflows/ci.yml)

List to keep track of development tools in a more funny way than having text notes.

Basically this is static application to tryout [solidjs](https://www.solidjs.com).
Once finished will be deployed using github pages.

> [!WARNING]
> Work in progress

## Technologies

[`solidjs`]: https://www.solidjs.com
[`@tanstack/solid-query`]: https://tanstack.com/query/latest/docs/framework/solid/overview
[`oxfmt`]: https://oxc.rs/docs/guide/usage/formatter
[`oxlint`]: https://oxc.rs/docs/guide/usage/linter
[`stylelint`]: https://stylelint.io
[`vite`]: https://vite.dev
[`vitest`]: https://vitest.dev

| Feature                  | Used library                                                                 |
| ------------------------ | ---------------------------------------------------------------------------- |
| Application core         | [`solidjs`]                                                                  |
| Async request management | [`@tanstack/solid-query`]                                                    |
| Format and lint          | [`oxfmt`], [`oxlint`], [`stylelint`] ([custom rules](./stylelint/README.md)) |
| Build                    | [`vite`]                                                                     |
| Unit test                | [`vitest`]                                                                   |
