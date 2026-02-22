import type { Meta, StoryObj } from '@storybook/react';
import Text from './TextComponent';

const meta: Meta<typeof Text> = {
  title: 'Atoms/Text',
  component: Text,
  parameters: {
    layout: 'centered',
    docs: {
      description: 'A flexible text component with multiple variants and sizes.',
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'body', 'caption', 'overline'],
      description: 'Text variant/style',
      defaultValue: 'body',
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'],
      description: 'Text size',
      defaultValue: 'md',
    },
    weight: {
      control: 'select',
      options: ['light', 'normal', 'medium', 'semibold', 'bold'],
      description: 'Font weight',
      defaultValue: 'normal',
    },
    color: {
      control: 'select',
      options: ['primary', 'secondary', 'success', 'warning', 'error', 'info', 'muted'],
      description: 'Text color',
      defaultValue: 'primary',
    },
    align: {
      control: 'select',
      options: ['left', 'center', 'right', 'justify'],
      description: 'Text alignment',
      defaultValue: 'left',
    },
    children: {
      control: 'text',
      description: 'Text content',
      defaultValue: 'This is sample text content.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Heading1: Story = {
  args: {
    variant: 'h1',
    size: '3xl',
    weight: 'bold',
    children: 'Heading 1 Text',
  },
};

export const Heading2: Story = {
  args: {
    variant: 'h2',
    size: '2xl',
    weight: 'semibold',
    children: 'Heading 2 Text',
  },
};

export const Heading3: Story = {
  args: {
    variant: 'h3',
    size: 'xl',
    weight: 'semibold',
    children: 'Heading 3 Text',
  },
};

export const Body: Story = {
  args: {
    variant: 'body',
    size: 'md',
    children: 'This is body text content with normal weight.',
  },
};

export const Caption: Story = {
  args: {
    variant: 'caption',
    size: 'sm',
    weight: 'medium',
    color: 'muted',
    children: 'This is caption text with muted color.',
  },
};

export const Overline: Story = {
  args: {
    variant: 'overline',
    size: 'sm',
    weight: 'medium',
    color: 'secondary',
    children: 'OVERLINE TEXT',
  },
};

export const Centered: Story = {
  args: {
    align: 'center',
    children: 'This text is centered.',
  },
};

export const Justified: Story = {
  args: {
    align: 'justify',
    children: 'This text is justified and will span the full width of its container.',
  },
};

export const Large: Story = {
  args: {
    size: 'xl',
    children: 'This is large text content.',
  },
};

export const Small: Story = {
  args: {
    size: 'sm',
    children: 'This is small text content.',
  },
};
