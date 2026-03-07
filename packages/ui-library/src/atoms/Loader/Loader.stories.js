import { Loader } from './Loader';
const meta = {
    title: 'Atoms/Loader',
    component: Loader,
    parameters: {
        layout: 'centered',
        docs: {
            description: 'A loading spinner component for indicating loading states.',
        },
    },
};
export default meta;
export const Default = {
    args: {
        size: 'md',
        color: 'primary',
    },
};
export const Small = {
    args: {
        size: 'sm',
        color: 'secondary',
    },
};
export const Large = {
    args: {
        size: 'lg',
        color: 'primary',
    },
};
export const WithText = {
    args: {
        size: 'md',
        color: 'primary',
        children: 'Loading...',
    },
};
//# sourceMappingURL=Loader.stories.js.map