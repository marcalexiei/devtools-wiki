import type { Config } from 'stylelint';

export default {
  extends: ['@marcalexiei/stylelint-config'],
  plugins: ['./stylelint/plugin.ts'],

  rules: {
    'devtools-wiki/motion-no-preference': true,
    'devtools-wiki/theme-no-missing-property': true,
  },

  overrides: [
    {
      files: ['**/*.scss'],
      extends: ['@marcalexiei/stylelint-config/scss'],
      referenceFiles: { files: 'src/style.scss', customSyntax: 'postcss-scss' },
    },
  ],
} satisfies Config;
