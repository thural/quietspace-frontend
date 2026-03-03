import React from 'react';
import { Badge } from '../../atoms';
import { NavItem, NavItemProps } from './NavItem';
import { NavMenu, INavMenuProps } from './NavMenu';

/**
 * Props for Navbar component
 */
export interface INavbarProps {
    /** Current pathname for determining active states */
    pathName: string;
    /** Navigation items configuration */
    navigationItems: {
        mainItems: any[];
        chat: any;
        profile: any;
        notification: any;
    };
    /** Notification data */
    notificationData: {
        hasPendingNotification: boolean;
        hasUnreadChat: boolean;
    };
    /** Error state */
    error?: Error | null;
    /** Additional props for customization */
    [key: string]: any;
}

/**
 * NavBar component.
 * 
 * This component represents the navigation bar of the application, 
 * consisting of links to various sections such as the feed, search, 
 * notifications, profile, and chat. It includes icons for each link 
 * that change based on the current pathname. The navbar also displays 
 * badges for unread notifications and chats.
 * 
 * @param {INavbarProps} props - The component props.
 * @returns {JSX.Element} - The rendered NavBar component containing 
 *                          navigation items and menus.
 */
const Navbar: React.FC<INavbarProps> = ({ 
    pathName,
    navigationItems,
    notificationData,
    error,
    ...props
}) => {
  if (error) {
    return <div>Error loading navigation: {error.message}</div>;
  }

  const { hasPendingNotification, hasUnreadChat } = notificationData;

  /**
   * Converts navigation config to NavItem props with JSX icons.
   */
  const convertToNavItemProps = (config: any): NavItemProps => ({
    linkTo: config.linkTo,
    pathName: config.pathName,
    icon: config.icons.icon,
    iconFill: config.icons.iconFill
  });

  const mainItemProps = navigationItems.mainItems.map(convertToNavItemProps);
  const chatProps = convertToNavItemProps(navigationItems.chat);
  const profileProps = convertToNavItemProps(navigationItems.profile);
  const notificationProps = convertToNavItemProps(navigationItems.notification);

  return (
    <nav {...props}>
      <div className="title">QS</div>
      <div>
        {mainItemProps.map((itemProps, index) => (
          <NavItem key={index} {...itemProps} />
        ))}
        <NavItem {...chatProps}>
          {hasUnreadChat && <Badge circle />}
        </NavItem>
        <NavItem {...profileProps} />
        <NavItem {...notificationProps}>
          {hasPendingNotification && <Badge circle />}
        </NavItem>
      </div>
      <div className="navbar-item menu">
        <NavMenu />
      </div>
    </nav>
  );
}

export default Navbar;
