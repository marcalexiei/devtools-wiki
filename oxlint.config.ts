import { baseConfig } from '@marcalexiei/oxlint-config/base';
import { domConfig } from '@marcalexiei/oxlint-config/dom';
import { nodeConfig } from '@marcalexiei/oxlint-config/node';
import { typescriptConfig } from '@marcalexiei/oxlint-config/typescript';
import { vitestConfig } from '@marcalexiei/oxlint-config/vitest';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [baseConfig, domConfig, typescriptConfig],

  env: {
    browser: true,
  },

  options: {
    // A rule on by default only warns, and a passing check is never read.
    denyWarnings: true,
  },

  rules: {
    // `lazy` needs a default export, and the pages have named ones.
    'promise/prefer-await-to-then': 'off',
    'typescript/explicit-function-return-type': 'off',
    'unicorn/filename-case': [
      'error',
      { cases: { camelCase: true, kebabCase: true, pascalCase: true }, ignore: ['^UI'] },
    ],
    // `parentElement?.dataset.theme` can't be assigned.
    'unicorn/prefer-dom-node-dataset': 'off',
    'unicorn/prefer-global-this': 'off',
  },

  overrides: [
    {
      // Biome's Solid rules, which oxlint has no equivalent for.
      files: ['src/**/*.tsx'],
      jsPlugins: ['eslint-plugin-solid'],
      rules: {
        'solid/no-destructure': 'error',
        'solid/no-react-specific-props': 'error',
        'solid/prefer-for': 'error',
      },
    },
    {
      files: ['{src,stylelint}/**/*.spec.{ts,tsx}'],
      ...vitestConfig,
      // Enabling `jest` alongside `vitest` reports every shared rule twice.
      plugins: ['vitest'],
      rules: {
        ...vitestConfig.rules,
        'unicorn/consistent-function-scoping': 'off',
        'vitest/consistent-each-for': 'off',
        // Testing Library's `getBy*` queries throw when nothing matches.
        'vitest/expect-expect': ['error', { assertFunctionNames: ['expect', 'screen.getBy*'] }],
        'vitest/prefer-called-with': 'off',
        // The mocks leave out what the tests don't need.
        'vitest/prefer-import-in-mock': 'off',
        // `queryBy*` returns `null`, not `false`.
        'vitest/prefer-strict-boolean-matchers': 'off',
        'vitest/require-hook': 'off',
        'vitest/require-mock-type-parameters': 'off',
      },
    },
    {
      files: ['*.config.ts', 'stylelint/**/*.ts'],
      ...nodeConfig,
      env: { node: true },
    },
  ],
});
