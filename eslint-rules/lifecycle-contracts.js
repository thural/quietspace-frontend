/**
 * Custom ESLint Rule: Lifecycle Contract Enforcement (LSP Subtyping)
 * Enforces that Presenters (L3b) honor Liskov Substitution contracts:
 * - `destroy()` must call `super.destroy()`
 * - `setState()` must call `super.setState()`
 */
export default {
  meta: {
    type: 'problem',
    docs: {
      description: 'Enforce lifecycle contract compliance for L3b Presenters',
    },
    schema: [],
    messages: {
      missingSuperDestroy: 'Presenter destroy() must call super.destroy() per LSP contract.',
      missingSuperSetState: 'Presenter setState() must call super.setState() per LSP contract.',
    },
  },
  create(context) {
    return {
      MethodDefinition(node) {
        const methodName = node.key.name;

        // Only inspect methods named destroy or setState
        if (methodName !== 'destroy' && methodName !== 'setState') return;

        // Check if this is inside a class that likely extends BasePresenter
        const classNode = node.parent?.parent;
        if (!classNode || (classNode.type !== 'ClassDeclaration' && classNode.type !== 'ClassExpression')) return;

        // Ensure the class actually extends a base class (e.g., BasePresenter) to avoid false positives
        if (!classNode.superClass) return;

        // Look for super call inside method body
        let hasSuperCall = false;
        const superCallPatterns = ['destroy', 'setState'];

        function visit(nodeToInspect) {
          if (!nodeToInspect || typeof nodeToInspect !== 'object') return;
          if (nodeToInspect.type === 'CallExpression') {
            const callee = nodeToInspect.callee;
            if (callee.type === 'MemberExpression' && callee.object.type === 'Super') {
              const prop = callee.property;
              if (prop.type === 'Identifier' && prop.name === methodName) {
                hasSuperCall = true;
              }
            }
          }
          for (const key in nodeToInspect) {
            if (key === 'parent') continue;
            const value = nodeToInspect[key];
            if (Array.isArray(value)) {
              value.forEach(visit);
            } else {
              visit(value);
            }
          }
        }

        visit(node.value?.body);

        if (!hasSuperCall) {
          context.report({
            node: node.key,
            messageId: methodName === 'destroy' ? 'missingSuperDestroy' : 'missingSuperSetState',
          });
        }
      },
    };
  },
};
