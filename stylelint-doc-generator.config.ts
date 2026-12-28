import { defineConfig } from 'stylelint-doc-generator';

export default defineConfig({
  plugin: 'stylelint/plugin.ts',
  ruleList: 'stylelint/README.md',
  ruleDocs: 'stylelint/rules/{name}.md',
  presets: [{ title: 'strict', emoji: '✅', config: { extends: './stylelint.config.ts' } }],
});
