# Light View Architecture — Re-render Pattern

## `setProps` / `patchProps`

Instead of full destroy-and-rebuild cycles, components should use incremental prop updates.

### Usage

```js
view.setProps({ count: 42 });
```

`setProps(partial)` merges the partial object into `this.props`, then calls the overridable `patchProps(prevProps, nextProps)` hook.

### Implementing `patchProps`

Subclasses override `patchProps` to update only the DOM nodes affected by the changed props:

```js
patchProps(prev, next) {
  if (next.count !== prev.count) {
    this._countEl.textContent = String(next.count);
  }
}
```

### When to use

- **Use `setProps`** for prop-only changes (counters, text, toggling child visibility, style tweaks).
- **Use full `render()`** only for initial mount or structural changes (different template, different parent).

### Guidelines

- Store element references in `mountChildren()` for nodes that will be patched.
- Keep `patchProps` idempotent — it should only update what actually changed.
- The default `patchProps` is a no-op; omitting it is fine for leaf components with no incremental updates.
