import { BaseView } from '@/core/BaseView';
import { UserQueryItemView } from '../../shared/user-query-item/UserQueryItem.js';
import { LoaderStyledView } from '../../shared/LoaderStyled.js';

export class UserQueryView extends BaseView {
  constructor({ fetchUserQuery = {}, userQueryList = [], style = {} } = {}) {
    super({ fetchUserQuery, userQueryList, style });
  }

  template() { return `<div class="user-query" style="display:flex;flex-direction:column;gap:0.5rem;"></div>`; }

  mountChildren() {
    const { fetchUserQuery, userQueryList, style } = this.props;
    Object.assign(this.element.style, style);

    if (fetchUserQuery.isPending) {
      const loader = new LoaderStyledView();
      this.element.appendChild(loader.render());
      this.children.push(loader);
    } else if (fetchUserQuery.isError) {
      this.element.textContent = fetchUserQuery.error?.message || 'Error loading users';
    } else {
      userQueryList.forEach(user => {
        const item = new UserQueryItemView({ data: user });
        this.element.appendChild(item.render());
        this.children.push(item);
      });
    }
  }
}

export function UserQuery(props) {
  const instance = new UserQueryView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default UserQuery;
