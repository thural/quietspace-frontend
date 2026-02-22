import type { Meta, StoryObj } from '@storybook/react';
import { Tabs } from './Tabs';

const meta: Meta<typeof Tabs> = {
  title: 'Molecules/Tabs',
  component: Tabs,
  parameters: {
    layout: 'centered',
    docs: {
      description: 'A tabbed navigation component for organizing content.',
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'pills', 'underline'],
      description: 'Tab style variant',
      defaultValue: 'default',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Tab size',
      defaultValue: 'md',
    },
    activeTab: {
      control: 'number',
      description: 'Index of the active tab',
      defaultValue: 0,
    },
    onTabChange: {
      action: 'tabChanged',
      description: 'Callback when tab changes',
    },
    children: {
      control: 'text',
      description: 'Tab content',
      defaultValue: 'Tab content',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    activeTab: 0,
    children: [
      { label: 'Tab 1', content: 'Content for tab 1' },
      { label: 'Tab 2', content: 'Content for tab 2' },
      { label: 'Tab 3', content: 'Content for tab 3' },
    ],
  },
};

export const Pills: Story = {
  args: {
    variant: 'pills',
    activeTab: 1,
    children: [
      { label: 'Active Pill', content: 'Active pill content' },
      { label: 'Inactive Pill', content: 'Inactive pill content' },
    ],
  },
};

export const Underline: Story = {
  args: {
    variant: 'underline',
    activeTab: 0,
    children: [
      { label: 'Underline Tab 1', content: 'First underline tab content' },
      { label: 'Underline Tab 2', content: 'Second underline tab Content' },
    ],
  },
};

export const Small: Story = {
  args: {
    size: 'sm',
    activeTab: 0,
    children: [
      { label: 'Small Tab', content: 'Small tab content' },
      { label: 'Another Small', content: 'More small tab content' },
    ],
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
    activeTab: 0,
    children: [
      { label: 'Large Tab', content: 'Large tab content' },
      { label: 'Another Large', content: 'More large tab Content' },
    ],
  },
};
