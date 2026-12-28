import type { Config } from 'stylelint';

export default {
  extends: ['@marcalexiei/stylelint-config'],

  overrides: [
    {
      files: ['**/*.scss'],
      extends: ['@marcalexiei/stylelint-config/scss'],
      referenceFiles: { files: 'src/style.scss', customSyntax: 'postcss-scss' },
    },
  ],
} satisfies Config;
