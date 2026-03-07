import Button from './Button';
const meta = {
    title: 'Atoms/Button',
    component: Button,
    parameters: {
        layout: 'centered',
        docs: {
            description: 'A versatile button component with multiple variants and states.',
        },
    },
    argTypes: {
        variant: {
            control: 'select',
            options: ['primary', 'secondary', 'danger', 'ghost', 'link'],
            description: 'Button style variant',
            defaultValue: 'primary',
        },
        size: {
            control: 'select',
            options: ['sm', 'md', 'lg'],
            description: 'Button size',
            defaultValue: 'md',
        },
        disabled: {
            control: 'boolean',
            description: 'Whether the button is disabled',
            defaultValue: false,
        },
        loading: {
            control: 'boolean',
            description: 'Whether the button is in loading state',
            defaultValue: false,
        },
        children: {
            control: 'text',
            description: 'Button content',
            defaultValue: 'Click me',
        },
    },
};
export default meta;
export const Primary = {
    args: {
        variant: 'primary',
        children: 'Primary Button',
    },
};
export const Secondary = {
    args: {
        variant: 'secondary',
        children: 'Secondary Button',
    },
};
export const Danger = {
    args: {
        variant: 'danger',
        children: 'Danger Button',
    },
};
export const Ghost = {
    args: {
        variant: 'ghost',
        children: 'Ghost Button',
    },
};
export const Link = {
    args: {
        variant: 'link',
        children: 'Link Button',
    },
};
export const Small = {
    args: {
        size: 'sm',
        children: 'Small Button',
    },
};
export const Large = {
    args: {
        size: 'lg',
        children: 'Large Button',
    },
};
export const Disabled = {
    args: {
        disabled: true,
        children: 'Disabled Button',
    },
};
export const Loading = {
    args: {
        loading: true,
        children: 'Loading Button',
    },
};
//# sourceMappingURL=Button.stories.js.map