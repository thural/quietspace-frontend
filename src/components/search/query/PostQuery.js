import { BaseView } from '@/core/BaseView';
import { LoaderStyledView } from '../../shared/LoaderStyled.js';
import { TypographyView } from '../../shared/Typography.js';

export class PostQueryView extends BaseView {
  constructor({ fetchPostQuery = {}, postQueryList = [] } = {}) {
    super({ fetchPostQuery, postQueryList });
  }

  template() { return `<div class="post-query" style="display:flex;flex-direction:column;gap:1rem;"></div>`; }

  mountChildren() {
    const { fetchPostQuery, postQueryList } = this.props;

    if (fetchPostQuery.isPending) {
      const loader = new LoaderStyledView();
      this.element.appendChild(loader.render());
      this.children.push(loader);
    } else if (fetchPostQuery.isError) {
      const err = new TypographyView({ type: 'h1', textContent: fetchPostQuery.error?.message || 'Error' });
      this.element.appendChild(err.render());
      this.children.push(err);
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
