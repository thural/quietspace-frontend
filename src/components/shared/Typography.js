import { BaseView } from '@/core/BaseView';

const HEADING_SIZES = { h1: '2rem', h2: '1.75rem', h3: '1.5rem', h4: '1.25rem', h5: '1rem', h6: '0.875rem' };
const HEADINGS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'];

/**
 * TypographyView - Text/heading component
 */
export class TypographyView extends BaseView {
  constructor({ type = '', className = '', style = {}, textContent = '' } = {}) {
    super({ type, className, style, textContent });
  }

  template() {
    const tag = (this.props.type && HEADINGS.includes(this.props.type)) ? this.props.type : 'p';
    return `<${tag}></${tag}>`;
  }

  mountChildren() {
    if (this.props.className) this.element.className = this.props.className;
    this.element.textContent = this.props.textContent;
    Object.assign(this.element.style, { lineHeight: '1.5', margin: '0', ...this.props.style });
    if (this.props.type && HEADING_SIZES[this.props.type]) {
      this.element.style.fontSize = HEADING_SIZES[this.props.type];
    }
  }
}

export function Typography(props) {
  const instance = new TypographyView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default Typography;
