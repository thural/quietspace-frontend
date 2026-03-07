import { AuthLayout } from './AuthLayout';
const meta = {
    title: 'Templates/AuthLayout',
    component: AuthLayout,
    parameters: {
        layout: 'fullscreen',
        docs: {
            description: 'Authentication page layout template with multiple variants.',
        },
    },
    argTypes: {
        variant: {
            control: 'select',
            options: ['centered', 'split', 'card'],
            description: 'Layout variant',
            defaultValue: 'centered',
        },
        title: {
            control: 'text',
            description: 'Authentication title',
            defaultValue: 'Welcome Back',
        },
        subtitle: {
            control: 'text',
            description: 'Authentication subtitle',
            defaultValue: 'Please sign in to your account',
        },
        showBranding: {
            control: 'boolean',
            description: 'Whether to show branding/logo',
            defaultValue: true,
        },
        showFooter: {
            control: 'boolean',
            description: 'Whether to show footer',
            defaultValue: true,
        },
        maxWidth: {
            control: 'text',
            description: 'Maximum width of auth container',
            defaultValue: '400px',
        },
        logo: {
            control: 'text',
            description: 'Logo or branding element',
            defaultValue: '🏢 My App',
        },
        footer: {
            control: 'text',
            description: 'Footer content',
            defaultValue: '© 2024 My Company. All rights reserved.',
        },
        background: {
            control: 'text',
            description: 'Background pattern or image',
            defaultValue: '',
        },
        children: {
            control: 'text',
            description: 'Main authentication content',
            defaultValue: 'Authentication form goes here',
        },
    },
};
export default meta;
export const Centered = {
    args: {
        variant: 'centered',
        title: 'Sign In',
        subtitle: 'Enter your credentials to access your account',
        children: '<div style={{ padding: "20px", background: "white", borderRadius: "8px" }}>Login Form Placeholder</div>',
    },
};
export const Split = {
    args: {
        variant: 'split',
        title: 'Welcome',
        subtitle: 'Sign in to continue',
        logo: '🚀 My App',
        children: '<div style={{ padding: "20px" }}>Split Layout Content</div>',
        footer: '© 2024 My Company',
    },
};
export const Card = {
    args: {
        variant: 'card',
        title: 'Login',
        subtitle: 'Welcome back',
        maxWidth: '450px',
        children: '<div style={{ padding: "30px" }}>Card Layout Content</div>',
    },
};
export const NoBranding = {
    args: {
        variant: 'centered',
        showBranding: false,
        title: 'Simple Login',
        children: '<div style={{ padding: "20px", background: "white", borderRadius: "8px" }}>No Branding Layout</div>',
    },
};
export const NoFooter = {
    args: {
        variant: 'centered',
        showFooter: false,
        title: 'Minimal Login',
        children: '<div style={{ padding: "20px", background: "white", borderRadius: "8px" }}>No Footer Layout</div>',
    },
};
export const WithCustomBackground = {
    args: {
        variant: 'centered',
        background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
        title: 'Styled Login',
        children: '<div style={{ padding: "20px", background: "white", borderRadius: "8px" }}>Custom Background Layout</div>',
    },
};
//# sourceMappingURL=AuthLayout.stories.js.map