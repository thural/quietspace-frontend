import { Container } from './Container';
const meta = {
    title: 'Atoms/Container',
    component: Container,
    parameters: {
        layout: 'centered',
        docs: {
            description: 'A flexible container component for layout and spacing.',
        },
    },
    argTypes: {
        variant: {
            control: 'select',
            options: ['default', 'fluid', 'centered'],
            description: 'Container variant',
            defaultValue: 'default',
        },
        padding: {
            control: 'select',
            options: ['none', 'sm', 'md', 'lg', 'xl'],
            description: 'Container padding',
            defaultValue: 'md',
        },
        maxWidth: {
            control: 'text',
            description: 'Maximum width of container',
            defaultValue: '1200px',
        },
        children: {
            control: 'text',
            description: 'Container content',
            defaultValue: 'Container content',
        },
    },
};
export default meta;
export const Default = {
    args: {
        children: 'This is a default container with medium padding.',
    },
};
export const Fluid = {
    args: {
        variant: 'fluid',
        children: 'This is a fluid container that takes full width.',
    },
};
export const Centered = {
    args: {
        variant: 'centered',
        children: 'This is a centered container with content in the middle.',
    },
};
export const NoPadding = {
    args: {
        padding: 'none',
        children: 'This container has no padding.',
    },
};
export const LargePadding = {
    args: {
        padding: 'xl',
        children: 'This container has extra large padding.',
    },
};
export const WithMaxWidth = {
    args: {
        maxWidth: '800px',
        children: 'This container has a maximum width of 800px.',
    },
};
//# sourceMappingURL=Container.stories.js.map