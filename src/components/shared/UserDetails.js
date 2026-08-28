import { BoxStyled } from "./BoxStyled";
import { Typography } from "./Typography";
import { Conditional } from "./Conditional";

/**
 * Vanilla JS implementation of UserDetails component.
 * Lifecycle: mount(container), destroy()
 */
export function UserDetails({
  user,
  scale = 3,
  isDisplayEmail = true,
  isDisplayName = true,
  children
} = {}) {
  let root = null;
  let boxInstance = null;
  let usernameInstance = null;
  let emailInstance = null;

  return {
    mount(container) {
      // Determine the effective size based on the scale prop
      const size = Math.min(Math.max(typeof scale === "number" ? scale : 3, 1), 6);
      const fontSize = `${Math.min(Math.max(3 / size, 0.8), 2)}rem`;
      const heading = `h${size}`;

      boxInstance = BoxStyled({ className: "user-details" });
      root = boxInstance.mount(container);

      if (isDisplayName) {
        usernameInstance = Typography({ type: heading, children: user.username, className: "username" });
        usernameInstance.mount(root);
      }

      if (isDisplayEmail) {
        emailInstance = Typography({ 
            type: "span", 
            children: user.email, 
            className: "email",
            style: { fontSize } 
        });
        emailInstance.mount(root);
      }

      if (children) {
        if (typeof children.mount === 'function') {
          children.mount(root);
        } else if (children instanceof HTMLElement) {
          root.appendChild(children);
        } else {
          root.textContent += children;
        }
      }

      return root;
    },

    destroy() {
      usernameInstance?.destroy();
      emailInstance?.destroy();
      boxInstance?.destroy();
      root = null;
    }
  };
}
