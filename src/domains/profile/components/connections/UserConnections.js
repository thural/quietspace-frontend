import { BaseView } from '@/core/BaseView';

export class UserConnectionsView extends BaseView {
  constructor({ userFetch, title = '', toggleView = null, createLoaderStyled = null, createUserQueryItem = null, createSearchBar = null } = {}) {
    super({ userFetch, title, toggleView, createLoaderStyled, createUserQueryItem, createSearchBar });
    this._queryResult = [];
  }

  template() { return `<div class="user-connections" style="position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:1000;background:#fff;border:1px solid #ddd;border-radius:0.5rem;padding:1rem;width:80%;max-width:400px;max-height:50vh;display:flex;flex-direction:column;gap:0.5rem;"></div>`; }

  render() {
    this.element = document.createElement('div');
    this.element.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:1000;background:#fff;border:1px solid #ddd;border-radius:0.5rem;padding:1rem;width:80%;max-width:400px;max-height:50vh;display:flex;flex-direction:column;gap:0.5rem;';

    if (this.props.userFetch.isLoading) {
      if (this.props.createLoaderStyled) {
        const loader = this.props.createLoaderStyled();
        loader.mount(this.element);
        this.children.push(loader);
      }
      return this.element;
    }

    const content = this.props.userFetch.data?.pages
      ? this.props.userFetch.data.pages.flatMap(page => page.content)
      : [];
    this._queryResult = [...content];

    const titleEl = document.createElement('h3');
    titleEl.style.cssText = 'text-align:center;margin:0 0 0.5rem;font-size:1.25rem;';
    titleEl.textContent = this.props.title;
    this.element.appendChild(titleEl);

    const listContainer = document.createElement('div');
    listContainer.className = 'list-container';
    listContainer.style.cssText = 'overflow-y:auto;flex:1;';
    this.element.appendChild(listContainer);

    const renderList = (items) => {
      listContainer.textContent = '';
      items.forEach(data => {
        if (this.props.createUserQueryItem) {
          const item = this.props.createUserQueryItem({ data, handleItemClick: this.props.toggleView });
          item.mount(listContainer);
          this.children.push(item);
        }
      });
    };

    renderList(this._queryResult);

    if (this.props.createSearchBar) {
      const search = this.props.createSearchBar({
        handleInputChange: (event) => {
          event.preventDefault();
          const value = event.target.value;
          const filtered = value.length
            ? this._queryResult.filter(f => f.username.includes(value) || f.email.includes(value))
            : [...this._queryResult];
          renderList(filtered);
        },
        handleInputFocus: (event) => event.preventDefault(),
        handleInputBlur: (event) => event.preventDefault()
      });
      search.mount(this.element);
      this.children.push(search);
    }

    return this.element;
  }
}

export function UserConnections(props) {
  const instance = new UserConnectionsView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default UserConnections;
