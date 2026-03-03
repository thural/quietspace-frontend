import React from 'react';
import { Switch } from '../../atoms';
import { PiBookmarkSimple, PiClockCounterClockwise, PiGearSix, PiMoon, PiSignOut, PiSun } from "react-icons/pi";
import { RiMenu3Fill } from "react-icons/ri";

/**
 * Props for NavMenu component
 */
export interface INavMenuProps {
    /** Theme mode state */
    isDarkMode: boolean;
    /** Function to toggle theme mode */
    setThemeMode: (isDarkMode: boolean) => void;
    /** Custom menu icon */
    menuIcon?: React.ReactNode;
    /** Custom links configuration */
    links?: Array<{
        to: string;
        text: string;
        Component: React.ReactNode;
    }>;
    /** Additional props for customization */
    [key: string]: any;
}

/**
 * NavMenu component.
 * 
 * This component renders a navigation menu with links to various sections of the application.
 * It includes links for saved items, activity, settings, and logout, each represented by an icon.
 * Additionally, it features a switch to toggle between light and dark themes.
 * 
 * @param {INavMenuProps} props - The component props.
 * @returns {JSX.Element} - The rendered NavMenu component containing the list of links and theme switch.
 */
const NavMenu: React.FC<INavMenuProps> = ({
    isDarkMode,
    setThemeMode,
    menuIcon = <RiMenu3Fill />,
    links = [
        { to: "/saved", text: "saved", Component: <PiBookmarkSimple /> },
        { to: "/activity", text: "activity", Component: <PiClockCounterClockwise /> },
        { to: "/settings", text: "settings", Component: <PiGearSix /> },
        { to: "/signout", text: "logout", Component: <PiSignOut /> },
    ],
    ...props
}) => {
    return (
        <div {...props}>
            {links.map((linkData, key) => (
                <div key={key} style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                    {linkData.Component}
                    <span>{linkData.text}</span>
                </div>
            ))}
            <div style={{ padding: '0.5rem 0.25rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
                {isDarkMode ? <PiMoon size="1.75rem" /> : <PiSun size="1.75rem" />}
                <Switch
                    size="lg"
                    checked={isDarkMode}
                    onChange={(checked) => setThemeMode(checked)}
                />
            </div>
        </div>
    );
}

export { NavMenu };
export default NavMenu;
