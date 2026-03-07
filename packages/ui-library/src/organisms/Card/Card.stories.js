import { Card } from './Card';
const meta = {
    title: 'Organisms/Card',
    component: Card,
    parameters: {
        layout: 'centered',
        docs: {
            description: 'A versatile card component for displaying content in a contained format.',
        },
    },
    argTypes: {
        variant: {
            control: 'select',
            options: ['default', 'elevated', 'outlined', 'filled'],
            description: 'Card style variant',
            defaultValue: 'default',
        },
        padding: {
            control: 'select',
            options: ['none', 'sm', 'md', 'lg'],
            description: 'Card padding',
            defaultValue: 'md',
        },
        interactive: {
            control: 'boolean',
            description: 'Whether card is interactive (clickable)',
            defaultValue: false,
        },
        shadow: {
            control: 'boolean',
            description: 'Whether to show shadow',
            defaultValue: true,
        },
        radius: {
            control: 'select',
            options: ['none', 'sm', 'md', 'lg', 'full'],
            description: 'Border radius',
            defaultValue: 'md',
        },
        title: {
            control: 'text',
            description: 'Card title',
            defaultValue: 'Card Title',
        },
        subtitle: {
            control: 'text',
            description: 'Card subtitle',
            defaultValue: 'Card subtitle text',
        },
        image: {
            control: 'text',
            description: 'Card image URL',
            defaultValue: '',
        },
        footer: {
            control: 'text',
            description: 'Card footer content',
            defaultValue: '',
        },
        onClick: {
            action: 'clicked',
            description: 'Callback when card is clicked',
        },
    },
};
export default meta;
export const Default = {
    args: {
        title: 'Default Card',
        subtitle: 'This is a default card with medium padding and shadow.',
        children: 'This is the main content of the card.',
    },
};
export const Elevated = {
    args: {
        variant: 'elevated',
        title: 'Elevated Card',
        subtitle: 'This card has an elevated appearance.',
        children: 'Elevated cards stand out more from the background.',
    },
};
export const Outlined = {
    args: {
        variant: 'outlined',
        title: 'Outlined Card',
        subtitle: 'This card has an outlined border.',
        children: 'Outlined cards have a visible border.',
    },
};
export const Filled = {
    args: {
        variant: 'filled',
        title: 'Filled Card',
        subtitle: 'This card has a filled background.',
        children: 'Filled cards have a solid background color.',
    },
};
export const WithImage = {
    args: {
        image: 'https://picsum.photos/seed/card/400/200.jpg',
        title: 'Card with Image',
        subtitle: 'This card includes an image.',
        children: 'Cards can include images alongside content.',
    },
};
export const Interactive = {
    args: {
        interactive: true,
        title: 'Interactive Card',
        subtitle: 'This card is clickable.',
        children: 'Interactive cards respond to user clicks.',
    },
};
export const NoPadding = {
    args: {
        padding: 'none',
        title: 'No Padding Card',
        children: 'This card has no internal padding.',
    },
};
export const LargePadding = {
    args: {
        padding: 'lg',
        title: 'Large Padding Card',
        children: 'This card has large internal padding.',
    },
};
export const WithFooter = {
    args: {
        footer: 'Card Footer Action',
        title: 'Card with Footer',
        subtitle: 'This card includes footer content.',
        children: 'Cards can have footer content for actions.',
    },
};
//# sourceMappingURL=Card.stories.js.map