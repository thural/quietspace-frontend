import { BaseView } from '@/core/BaseView';
import { InfinateScrollContainerView } from '@/components/shared/InfinateScrollContainer.js';
import { LoaderStyledView } from '@/components/shared/LoaderStyled.js';

export class UserQueryListView extends BaseView {
  constructor({ userFetch, renderItem } = {}) {
    super({ userFetch, renderItem });
  }

  template() { return `<div class="user-query-list" style="width:100%;height:fit-content;display:block;box-sizing:border-box;"></div>`; }

  render() {
    this.element = document.createElement('div');
    this.element.style.cssText = 'width:100%;height:fit-content;display:block;box-sizing:border-box;';

    const { isPending, isError, error, isFetchingNextPage, hasNextPage, fetchNextPage } = this.props.userFetch;

    if (isPending) {
      const loader = new LoaderStyledView();
      this.element.appendChild(loader.render());
      this.children.push(loader);
    } else if (isError) {
      const errEl = document.createElement('h1');
      errEl.textContent = error?.message || 'Error loading users';
      this.element.appendChild(errEl);
    } else {
      const content = this.props.userFetch.data?.pages
        ? this.props.userFetch.data.pages.flatMap(page => page.content)
        : [];

      content.forEach(data => {
        const itemEl = this.props.renderItem(data);
        if (itemEl instanceof HTMLElement) this.element.appendChild(itemEl);
      });
    }

    return this.element;
  }
}

export function UserQueryList(props) {
  const instance = new UserQueryListView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default UserQueryList;
