import { BaseView } from '@/core/BaseView';

export class UserQueryView extends BaseView {
  constructor({ fetchUserQuery = {}, userQueryList = [], style = {}, createUserQueryItem = null, createLoaderStyled = null } = {}) {
    super({ fetchUserQuery, userQueryList, style, createUserQueryItem, createLoaderStyled });
  }

  template() { return `<div class="user-query" style="display:flex;flex-direction:column;gap:0.5rem;"></div>`; }

  mountChildren() {
    const { fetchUserQuery, userQueryList, style } = this.props;
    Object.assign(this.element.style, style);

    if (fetchUserQuery.isPending) {
      if (this.props.createLoaderStyled) {
        const loader = this.props.createLoaderStyled();
        loader.mount(this.element);
        this.children.push(loader);
      }
    } else if (fetchUserQuery.isError) {
      this.element.textContent = fetchUserQuery.error?.message || 'Error loading users';
    } else {
      userQueryList.forEach(user => {
        const item = this.props.createUserQueryItem
          ? this.props.createUserQueryItem({ data: user })
          : null;
        if (item) {
          item.mount(this.element);
          this.children.push(item);
        }
      });
    }
  }
}

export function UserQuery(props) {
  const instance = new UserQueryView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default UserQuery;
