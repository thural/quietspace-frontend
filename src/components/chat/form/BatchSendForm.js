import { BaseView } from '@/core/BaseView';
import SearchBar from '@/components/profile/searchbar/SearchBar.js';
import { DarkButtonView } from '@/components/shared/buttons/DarkButton.js';
import { CheckBoxView } from '@/components/shared/CheckBox.js';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent.js';
import { InputStyledView } from '@/components/shared/InputStyled.js';
import { LoaderStyledView } from '@/components/shared/LoaderStyled.js';
import { TypographyView } from '@/components/shared/Typography.js';
import { UserQueryItemView } from '@/components/shared/UserQueryItem.js';
import batchShareFormService from '@/services/hook/chat/batchShareFormService.js';
import { createSearch } from '@/services/hook/search/searchService.js';
import { assertIsNotNullish } from '@/utils/assertions.js';

const connectionStyles = { container: { display: 'flex', flexDirection: 'column', padding: '1rem', gap: '1rem', width: '100%' } };

export class BatchSendFormView extends BaseView {
  constructor({ postId = null } = {}) {
    super({ postId });
  }

  template() { return `<div class="batch-send-form"></div>`; }

  render() {
    this.element = document.createElement('div');

    try {
      assertIsNotNullish({ postId: this.props.postId });
    } catch (error) {
      const err = new ErrorComponentView({ message: error.message });
      this.element.appendChild(err.render());
      this.children.push(err);
      return this.element;
    }

    const searchData = createSearch();
    const formData = batchShareFormService(this.props.postId);
    const { userQueryList, handleInputChange, handleInputFocus, handleInputBlur, fetchUserQuery } = searchData;
    const { handleUserSelect, handleMessageChange, handleSend } = formData;

    Object.assign(this.element.style, connectionStyles.container);

    if (fetchUserQuery?.isPending) {
      const loader = new LoaderStyledView();
      this.element.appendChild(loader.render());
      this.children.push(loader);
      return this.element;
    }

    const centerDiv = document.createElement('div');
    centerDiv.style.cssText = 'display:flex;align-items:center;justify-content:center;';
    const heading = new TypographyView({ type: 'h3', textContent: 'share' });
    centerDiv.appendChild(heading.render());
    this.children.push(heading);
    this.element.appendChild(centerDiv);

    const searchBar = new SearchBar({ placeHolder: 'search a user', handleInputBlur, handleInputChange, handleInputFocus });
    this.element.appendChild(searchBar.render());
    this.children.push(searchBar);

    if (userQueryList && userQueryList.length > 0) {
      const listContainer = document.createElement('div');
      userQueryList.forEach((data) => {
        const item = new UserQueryItemView({ data, hasFollowToggle: false });
        const itemWrapper = document.createElement('div');
        itemWrapper.appendChild(item.render());
        this.children.push(item);

        const checkbox = new CheckBoxView({ value: data.id, handleChange: () => handleUserSelect(data.id) });
        itemWrapper.appendChild(checkbox.render());
        this.children.push(checkbox);
        listContainer.appendChild(itemWrapper);
      });
      this.element.appendChild(listContainer);
    }

    const input = new InputStyledView({ placeholder: 'write a message', onChange: handleMessageChange });
    this.element.appendChild(input.render());
    this.children.push(input);

    const btn = new DarkButtonView({ name: 'send', handleClick: handleSend });
    this.element.appendChild(btn.render());
    this.children.push(btn);

    return this.element;
  }

  bindEvents() {
    const handler = (e) => e.stopPropagation();
    this.element.addEventListener('click', handler);
    this.autoDispose(() => this.element.removeEventListener('click', handler));
  }
}

export function BatchShareForm(props) {
  const instance = new BatchSendFormView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default BatchShareForm;
