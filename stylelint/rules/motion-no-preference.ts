import { AtRule } from 'postcss';
import type { ChildNode, Container, Declaration } from 'postcss';
import stylelint from 'stylelint';
import type { Rule } from 'stylelint';

const ruleName = 'devtools-wiki/motion-no-preference';
const mediaParams = '(prefers-reduced-motion: no-preference)';

const messages = stylelint.utils.ruleMessages(ruleName, {
  expected: (property: string) => `Expected "${property}" to be inside "@media ${mediaParams}"`,
});

const isMotionMedia = (node: ChildNode | Container): node is AtRule =>
  node instanceof AtRule && node.name === 'media' && node.params.includes(mediaParams);

function isAllowed(declaration: Declaration): boolean {
  let node: Container | undefined = declaration.parent;
  while (node) {
    if (isMotionMedia(node) || (node instanceof AtRule && node.name.endsWith('keyframes'))) {
      return true;
    }
    node = node.parent as Container | undefined;
  }
  return false;
}

function moveToMedia(declaration: Declaration): void {
  const { parent } = declaration;
  if (!parent) {
    return;
  }
  let media = parent.nodes.find((node) => isMotionMedia(node));
  if (!media) {
    media = new AtRule({ name: 'media', params: mediaParams, nodes: [] });
    // Rules that run later need a position to report.
    media.source = declaration.source;
    // Sass and CSS nesting want declarations before nested rules.
    const last = parent.nodes.findLast((node) => node.type === 'decl') ?? declaration;
    last.after(media);
  }
  media.append(declaration);
}

const rule: Rule<true> = (primary) => (root, result) => {
  if (!stylelint.utils.validateOptions(result, ruleName, { actual: primary, possible: [true] })) {
    return;
  }
  root.walkDecls(/^(?:transition|animation)(?:-|$)/, (declaration) => {
    if (declaration.value === 'none' || isAllowed(declaration)) {
      return;
    }
    stylelint.utils.report({
      ruleName,
      result,
      node: declaration,
      message: messages.expected,
      messageArgs: [declaration.prop],
      fix: () => {
        moveToMedia(declaration);
      },
    });
  });
};

rule.ruleName = ruleName;
rule.messages = messages;
rule.meta = {
  url: 'https://github.com/marcalexiei/devtools-wiki/blob/main/stylelint/rules/motion-no-preference.md',
  fixable: true,
};

export default stylelint.createPlugin(ruleName, rule);
