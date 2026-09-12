import { PostQueryView } from './PostQuery.js';
import { LoaderStyledFactory } from '@/components/shared/LoaderStyledFactory.js';
import { TypographyFactory } from '@/components/shared/TypographyFactory.js';

export function PostQueryFactory(props = {}) {
  const instance = new PostQueryView({
    ...props,
    createLoaderStyled: LoaderStyledFactory,
    createTypography: TypographyFactory,
  });
  return {
    mount(c) { c.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); },
  };
}
export default PostQueryFactory;
