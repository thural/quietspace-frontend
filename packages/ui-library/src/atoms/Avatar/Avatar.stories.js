import { Avatar } from './Avatar';
const meta = {
    title: 'Atoms/Avatar',
    component: Avatar,
    parameters: {
        layout: 'centered',
        docs: {
            description: 'A versatile avatar component for displaying user profile images.',
        },
    },
    argTypes: {
        src: {
            control: 'text',
            description: 'Avatar image source',
            defaultValue: 'https://picsum.photos/seed/avatar/100/100.jpg',
        },
        alt: {
            control: 'text',
            description: 'Alt text for accessibility',
            defaultValue: 'User Avatar',
        },
        size: {
            control: 'select',
            options: ['xs', 'sm', 'md', 'lg', 'xl'],
            description: 'Avatar size',
            defaultValue: 'md',
        },
        variant: {
            control: 'select',
            options: ['circle', 'square', 'rounded'],
            description: 'Avatar shape variant',
            defaultValue: 'circle',
        },
        fallback: {
            control: 'text',
            description: 'Fallback text or initials',
            defaultValue: 'JD',
        },
    },
};
export default meta;
export const Default = {
    args: {
        src: 'https://picsum.photos/seed/avatar1/100/100.jpg',
        alt: 'Default Avatar',
    },
};
export const Square = {
    args: {
        variant: 'square',
        src: 'https://picsum.photos/seed/avatar2/100/100.jpg',
        alt: 'Square Avatar',
    },
};
export const Rounded = {
    args: {
        variant: 'rounded',
        src: 'https://picsum.photos/seed/avatar3/100/100.jpg',
        alt: 'Rounded Avatar',
    },
};
export const Small = {
    args: {
        size: 'sm',
        src: 'https://picsum.photos/seed/avatar4/80/80.jpg',
        alt: 'Small Avatar',
    },
};
export const Large = {
    args: {
        size: 'lg',
        src: 'https://picsum.photos/seed/avatar5/150/150.jpg',
        alt: 'Large Avatar',
    },
};
export const ExtraLarge = {
    args: {
        size: 'xl',
        src: 'https://picsum.photos/seed/avatar6/200/200.jpg',
        alt: 'Extra Large Avatar',
    },
};
export const WithFallback = {
    args: {
        src: '', // Empty src to trigger fallback
        fallback: 'AB',
        alt: 'Avatar with Fallback',
    },
};
//# sourceMappingURL=Avatar.stories.js.map