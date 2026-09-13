import { BaseView } from '@/core/BaseView';

/**
 * PhotoDisplayView - Displays a photo from PhotoResponse
 */
export class PhotoDisplayView extends BaseView {
  constructor({ photoResponse = null } = {}) {
    super({ photoResponse });
  }

  template() {
    return `<div class="photo-display"></div>`;
  }

  mountChildren() {
    if (this.props.photoResponse && this.props.photoResponse.data) {
      const img = document.createElement('img');
      img.src = `data:${this.props.photoResponse.type};base64,${this.props.photoResponse.data}`;
      img.alt = this.props.photoResponse.name || '';
      img.style.cssText = 'max-width:100%;border-radius:1rem;';
      this.element.appendChild(img);
    } else {
      const p = document.createElement('p');
      p.textContent = 'No photo available';
      this.element.appendChild(p);
    }
  }
}

export function PhotoDisplay(props) {
  const instance = new PhotoDisplayView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default PhotoDisplay;
