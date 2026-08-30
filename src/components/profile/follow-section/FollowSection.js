import { BaseView } from '@/core/BaseView';

export class FollowSectionView extends BaseView {
  constructor({ postsCount = 0, followingsCount = 0, followersCount = 0, toggleFollowings = null, toggleFollowers = null, children = [] } = {}) {
    super({ postsCount, followingsCount, followersCount, toggleFollowings, toggleFollowers, children });
    this._listeners = [];
  }

  template() { return `<div class="follow-section" style="display:flex;justify-content:space-between;align-items:center;font-size:0.875rem;margin:2rem 0;"></div>`; }

  mountChildren() {
    const { postsCount, followingsCount, followersCount, toggleFollowings, toggleFollowers, children } = this.props;

    const postsEl = document.createElement('p');
    postsEl.style.cssText = 'text-align:center;font-weight:600;font-size:1.1rem;cursor:pointer;margin:0;';
    postsEl.textContent = `${postsCount} posts`;
    this.element.appendChild(postsEl);

    const countsRow = document.createElement('div');
    countsRow.style.cssText = 'display:flex;justify-content:space-around;gap:2rem;';

    const followingsEl = document.createElement('p');
    followingsEl.style.cssText = 'text-align:center;font-size:1.1rem;cursor:pointer;font-weight:600;margin:0;';
    followingsEl.textContent = `${followingsCount} followings`;
    if (toggleFollowings) {
      const handler = () => toggleFollowings();
      followingsEl.addEventListener('click', handler);
      this._listeners.push({ el: followingsEl, handler });
    }
    countsRow.appendChild(followingsEl);

    const followersEl = document.createElement('p');
    followersEl.style.cssText = 'text-align:center;cursor:pointer;font-size:1.1rem;font-weight:600;margin:0;';
    followersEl.textContent = `${followersCount} followers`;
    if (toggleFollowers) {
      const handler = () => toggleFollowers();
      followersEl.addEventListener('click', handler);
      this._listeners.push({ el: followersEl, handler });
    }
    countsRow.appendChild(followersEl);

    this.element.appendChild(countsRow);

    const childArray = Array.isArray(children) ? children : [children];
    childArray.forEach(child => {
      if (child instanceof HTMLElement) this.element.appendChild(child);
    });
  }

  destroy() {
    this._listeners.forEach(({ el, handler }) => el.removeEventListener('click', handler));
    this._listeners = [];
    super.destroy();
  }
}

export function FollowSection(props) {
  const instance = new FollowSectionView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default FollowSection;
