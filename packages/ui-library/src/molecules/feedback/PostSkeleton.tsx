import { Skeleton } from "@/shared/ui/components"
import { Container } from '@/shared/ui/components/layout/Container'
import { getSpacing, getRadius } from '../../utils';
import { css } from '@emotion/css';

const postSkeletonContainerStyles = css`
  width: 100%;
  margin: ${getSpacing({}, 'md')};
`;

const postSkeletonAvatarStyles = css`
  margin-bottom: ${getSpacing({}, 'lg')};
`;

const postSkeletonLineStyles = css`
  margin-top: ${getSpacing({}, 'xs')};
`;

const postSkeletonLineShortStyles = css`
  margin-top: ${getSpacing({}, 'xs')};
  width: 70%;
`;

const PostSkeleton = () => {
    return (
        <Container css={postSkeletonContainerStyles}>
            <Skeleton width={50} height={50} radius={getRadius({}, 'full')} css={postSkeletonAvatarStyles} />
            <Skeleton height={8} radius={getRadius({}, 'sm')} />
            <Skeleton height={8} css={postSkeletonLineStyles} radius={getRadius({}, 'sm')} />
            <Skeleton height={8} css={postSkeletonLineShortStyles} radius={getRadius({}, 'sm')} />
        </Container>
    )
}

export default PostSkeleton