import { ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize, ComponentVariant } from '../../../utils/types';

/**
 * Footer link interface
 */
export interface IFooterLink {
  /** Unique identifier */
  id?: string;
  
  /** Link label */
  label: string;
  
  /** Link URL */
  href: string;
  
  /** Icon component */
  icon?: ReactNode;
  
  /** Custom CSS classes */
  className?: string;
  
  /** Click handler */
  onClick?: (event: React.MouseEvent) => void;
}

/**
 * Footer social link interface
 */
export interface IFooterSocialLink extends IFooterLink {
  /** Social platform name */
  platform: string;
  
  /** Open in new tab */
  external?: boolean;
}

/**
 * Footer section interface
 */
export interface IFooterSection {
  /** Section identifier */
  id?: string;
  
  /** Section title */
  title?: string;
  
  /** Section items */
  items?: IFooterItem[];
  
  /** Custom CSS classes */
  className?: string;
}

/**
 * Footer item interface
 */
export interface IFooterItem {
  /** Item type */
  type: 'link' | 'social' | 'newsletter' | 'contact' | 'copyright' | 'custom';
  
  /** Unique identifier */
  id?: string;
  
  /** Item label */
  label?: string;
  
  /** Item URL (for links) */
  href?: string;
  
  /** Icon component */
  icon?: ReactNode;
  
  /** Description text */
  description?: string;
  
  /** Form component (for contact) */
  form?: ReactNode;
  
  /** Custom CSS classes */
  className?: string;
  
  /** Click handler */
  onClick?: (event: React.MouseEvent) => void;
}

/**
 * Footer newsletter interface
 */
export interface IFooterNewsletter {
  /** Newsletter title */
  title?: string;
  
  /** Newsletter description */
  description?: string;
  
  /** Placeholder text */
  placeholder?: string;
  
  /** Submit button text */
  buttonText?: string;
}

/**
 * Footer contact interface
 */
export interface IFooterContact {
  /** Contact button label */
  label?: string;
  
  /** Contact form component */
  form?: ReactNode;
}

/**
 * Footer layout interface
 */
export interface IFooterLayout {
  /** Maximum width */
  maxWidth?: string;
  
  /** Content padding */
  padding?: string;
  
  /** Background color */
  backgroundColor?: string;
  
  /** Text color */
  textColor?: string;
  
  /** Border color */
  borderColor?: string;
}

/**
 * Footer component props interface
 */
export interface IFooterProps {
  /** Theme tokens for styling */
  theme: ThemeTokens;
  
  /** Footer variant */
  variant?: ComponentVariant | 'default';
  
  /** Footer size */
  size?: ComponentSize;
  
  /** Footer sections array */
  sections?: IFooterSection[];
  
  /** Copyright text */
  copyright?: string;
  
  /** Bottom content area */
  bottomContent?: ReactNode;
  
  /** Newsletter configuration */
  newsletter?: IFooterNewsletter;
  
  /** Contact configuration */
  contact?: IFooterContact;
  
  /** Layout configuration */
  layout?: IFooterLayout;
  
  /** Custom CSS classes */
  className?: string;
  
  /** Custom inline styles */
  style?: React.CSSProperties;
  
  /** Test ID for testing */
  testId?: string;
  
  /** Newsletter subscribe handler */
  onNewsletterSubscribe?: (email: string) => void;
}

/**
 * Footer component state interface
 */
export interface IFooterState {
  /** Newsletter subscription status */
  isNewsletterSubscribed: boolean;
  
  /** Contact form visibility */
  contactFormVisible: boolean;
}

/**
 * Footer theme tokens interface
 */
export interface IFooterThemeTokens {
  /** Background color */
  backgroundColor: string;
  
  /** Text color */
  textColor: string;
  
  /** Border color */
  borderColor: string;
  
  /** Link color */
  linkColor: string;
  
  /** Link hover color */
  linkHoverColor: string;
  
  /** Social link background */
  socialBackgroundColor: string;
  
  /** Social link hover background */
  socialHoverBackgroundColor: string;
}

/**
 * Footer responsive configuration
 */
export interface IFooterResponsive {
  /** Mobile breakpoint */
  mobileBreakpoint: string;
  
  /** Tablet breakpoint */
  tabletBreakpoint: string;
  
  /** Desktop breakpoint */
  desktopBreakpoint: string;
  
  /** Mobile layout behavior */
  mobileLayout: 'stacked' | 'horizontal' | 'minimal';
}
