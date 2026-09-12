import { BaseView } from '@/core/BaseView';
import { FlexStyledView } from '@/components/shared/FlexStyled.js';
import { PrivateBlockView } from '@/components/shared/PrivateBlock.js';

const chatPlaceholderStyles = {
  chatboard: { display: 'flex', overflow: 'hidden', flexFlow: 'column nowrap', width: '100%' },
};

export class PlaceholderView extends BaseView {
  constructor({ message = '', Icon = null, type = 'h3' } = {}) {
    super({ message, Icon, type });
  }

  template() { return `<div class="placeholder"></div>`; }

  mountChildren() {
    Object.assign(this.element.style, chatPlaceholderStyles.chatboard);
    const flex = new FlexStyledView();
    this.element.appendChild(flex.render());
    this.children.push(flex);

    const pb = new PrivateBlockView({ message: this.props.message });
    flex.element.appendChild(pb.render());
    this.children.push(pb);
  }
}

export function Placeholder(props) {
  const instance = new PlaceholderView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default Placeholder;
