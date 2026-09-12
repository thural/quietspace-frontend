import { BaseView } from '@/core/BaseView';

export class PostQueryView extends BaseView {
  constructor({ fetchPostQuery = {}, postQueryList = [], createLoaderStyled = null, createTypography = null } = {}) {
    super({ fetchPostQuery, postQueryList, createLoaderStyled, createTypography });
  }

  template() { return `<div class="post-query" style="display:flex;flex-direction:column;gap:1rem;"></div>`; }

  mountChildren() {
    const { fetchPostQuery, postQueryList } = this.props;

    if (fetchPostQuery.isPending) {
      if (this.props.createLoaderStyled) {
        const loader = this.props.createLoaderStyled();
        loader.mount(this.element);
        this.children.push(loader);
      }
    } else if (fetchPostQuery.isError) {
      if (this.props.createTypography) {
        const err = this.props.createTypography({ type: 'h1', textContent: fetchPostQuery.error?.message || 'Error' });
        err.mount(this.element);
        this.children.push(err);
      }
    } else {
      (postQueryList || []).forEach(post => {
        const card = document.createElement('div');
        card.style.cssText = 'padding:1rem;border:1px solid #dcdcdc;border-radius:1rem;';
        card.innerHTML = `<p>${post?.content || ''}</p>`;
        this.element.appendChild(card);
      });
    }
  }
}

export function PostQuery(props) {
  const instance = new PostQueryView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default PostQuery;
