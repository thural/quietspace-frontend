/**
 * One-Shot Layout Constructor (JSX Pragma / Hyperscript function)
 * 
 * This function is the custom JSX factory that Babel/SWC/esbuild compiles JSX
 * tags into. It transforms XML-like syntax into DOM element construction.
 * 
 * Pattern: h(tag, props, ...children)
 * 
 * Rules enforced:
 * - Polymorphic child unpacking (objects with {el, nodes}, native Nodes, primitives)
 * - XSS-safe text node creation via document.createTextNode
 * - Inline event binder interception (on[Event] -> addEventListener)
 * - ref callback pointer extraction
 */

export function h(tag, props, ...children) {
  // 1. Component functions execute directly (evaluate inner component first)
  if (typeof tag === 'function') {
    return tag({ ...props, children: children.flat(Infinity) });
  }

  // 2. Create native HTML element
  const element = document.createElement(tag);

  // 3. Property & Inline Event Binding
  if (props) {
    Object.entries(props).forEach(([key, value]) => {
      if (key.startsWith('on') && typeof value === 'function') {
        // e.g., onClick -> click event listener (camelCase -> lowercase)
        element.addEventListener(key.slice(2).toLowerCase(), value);
      } else if (key === 'className' || key === 'class') {
        element.className = value;
      } else if (key === 'ref' && typeof value === 'function') {
        // Pointer extraction hook - expose DOM node reference
        value(element);
      } else if (value !== false && value !== null && value !== undefined) {
        // Standard DOM attribute setter (excludes event handlers, className, ref)
        element.setAttribute(key, value);
      }
    });
  }

  // 4. Rule 2: Composition Resolution & Polymorphic Child Unpacking
  // Children are flattened to handle nested arrays naturally
  children.flat(Infinity).forEach((child) => {
    if (child === null || child === undefined || child === false) return;

    // Case A: Nested View Interface Object ({ el, nodes })
    // The child component has already evaluated to its interface object;
    // extract and append the physical root node.
    if (typeof child === 'object' && child.el instanceof Node) {
      element.appendChild(child.el);
    }
    // Case B: Raw Native Node
    else if (child instanceof Node) {
      element.appendChild(child);
    }
    // Case C: Primitives -> Rule 3C: Safe XSS Text Node Creation
    // String/number values are translated through createTextNode to prevent
    // markup injection / XSS vulnerabilities.
    else {
      element.appendChild(document.createTextNode(String(child)));
    }
  });

  return element;
}

/**
 * Convenience: Short alias for the factory function.
 * Allows using <jsx>... instead of <h>... if desired.
 * In practice, most configs map the pragma to `h`, so this is typically
 * the same function reference.
 */
export const jsx = h;

export default h;